import { codeToHtml } from 'shiki';
import { transformerStyleToClass } from '@shikijs/transformers';
import { shellLinks } from './shell-links.js';

const sources = import.meta.glob('/src/routes/**/code/*.{sh,txt}', {
  eager: true,
  query: '?raw',
  import: 'default'
});

/** @param {string} path */
function namespaceFor(path) {
  const article = path.match(/^\/src\/routes\/\(articles\)\/\(([^/()]+)\)\//);
  if (article) return article[1];

  const kb = path.match(/^\/src\/routes\/kb\/([^/]+)\//);
  return kb?.[1] ?? null;
}

async function highlightAll() {
  const toClass = transformerStyleToClass({ classPrefix: 'shiki-' });
  const blocks = new Map();

  for (const [path, source] of Object.entries(sources)) {
    const isShell = path.endsWith('.sh');
    const namespace = namespaceFor(path);
    const links = isShell && namespace ? await shellLinks(source, namespace) : [];

    const html = await codeToHtml(source, {
      lang: isShell ? 'shellscript' : 'text',
      theme: 'nord',
      transformers: [toClass],
      decorations: links.map(({ start, end, href }) => ({
        start,
        end,
        tagName: 'a',
        properties: { href, rel: 'help' },
        alwaysWrap: true
      }))
    });

    blocks.set(path, html);
  }

  return { blocks, css: toClass.getCSS() };
}

export const highlighted = highlightAll();
