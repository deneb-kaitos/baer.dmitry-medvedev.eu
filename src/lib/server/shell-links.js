import { createSourceIndex, parse, walk } from 'sh-syntax';
import { resolveTerm } from './resolve-term.js';

/**
 * @param {string} source
 * @param {string} namespace
 * @returns {Promise<Array<{ start: number, end: number, href: string }>>}
 */
export async function shellLinks(source, namespace) {
  const tree = await parse(source);
  const sourceIndex = createSourceIndex(source);
  const links = [];

  walk(tree, (node) => {
    if (node.type !== 'CallExpr') return;

    for (const word of node.args ?? []) {
      if (word.parts.length !== 1) continue;

      const [part] = word.parts;
      if (part.type !== 'Lit') continue;

      const href = resolveTerm(part.value, namespace);
      if (href === null) continue;

      links.push({
        start: sourceIndex(part.start),
        end: sourceIndex(part.end),
        href
      });
    }
  });

  return links;
}
