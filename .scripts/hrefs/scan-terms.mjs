import { randomUUID } from 'node:crypto';
import { glob, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, walk } from 'sh-syntax';

const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
const ignoreFile = new URL('./ignore.json', import.meta.url);
const registryFile = new URL('./terms.json', import.meta.url);

const ignored = new Set(JSON.parse(await readFile(ignoreFile, 'utf8')));
const registry = JSON.parse(await readFile(registryFile, 'utf8'));
const discovered = new Set();

const termPattern = /^[A-Za-z][A-Za-z0-9_-]*$/;
const namespacePattern = /^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/;

for await (const path of glob('src/routes/**/code/*.sh', { cwd: projectRoot })) {
  const source = await readFile(join(projectRoot, path), 'utf8');
  const tree = await parse(source, { filepath: path });

  walk(tree, (node) => {
    if (node.type !== 'CallExpr') return;

    for (const word of node.args ?? []) {
      if (word.parts.length !== 1) continue;

      const [part] = word.parts;
      if (part.type !== 'Lit') continue;

      const term = part.value;
      if (termPattern.test(term) && !ignored.has(term)) {
        discovered.add(term);
      }
    }
  });
}

const added = [...discovered]
  .filter((term) => !Object.hasOwn(registry, term))
  .sort();

if (added.length > 0) {
  for (const term of added) {
    registry[term] = null;
  }

  const temporaryFile = new URL(`terms.${randomUUID()}.tmp`, registryFile);

  try {
    await writeFile(temporaryFile, `${JSON.stringify(registry, null, 2)}\n`);
    await rename(temporaryFile, registryFile);
  } finally {
    await rm(temporaryFile, { force: true });
  }

  console.log(`Added ${added.length} terms: ${added.join(', ')}`);
}

const pending = [];
const articleDirectories = new Set();

for (const [term, namespaces] of Object.entries(registry)) {
  if (!termPattern.test(term)) {
    throw new Error(`Invalid term in terms.json: ${term}`);
  }

  if (namespaces === null) {
    pending.push(term);
    continue;
  }

  if (!Array.isArray(namespaces)) {
    throw new Error(`Expected null or an array of namespaces for "${term}"`);
  }

  for (const namespace of namespaces) {
    if (typeof namespace !== 'string' || !namespacePattern.test(namespace)) {
      throw new Error(`Invalid namespace for "${term}": ${JSON.stringify(namespace)}`);
    }

    articleDirectories.add(join('src', 'routes', 'kb', namespace, term));
  }
}

for (const directory of articleDirectories) {
  const page = join(directory, '+page.svelte');

  await mkdir(join(projectRoot, directory), { recursive: true });

  try {
    await writeFile(join(projectRoot, page), '', { flag: 'wx' });
    console.log(`Created ${page}`);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
}

if (pending.length > 0) {
  console.error(`Classify ${pending.length} terms in .scripts/hrefs/terms.json:`);
  for (const term of pending.sort()) {
    console.error(`  ${term}`);
  }
  process.exitCode = 1;
} else {
  console.log('All terms are classified.');
}
