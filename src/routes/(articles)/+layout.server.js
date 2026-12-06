import { highlighted } from '#lib/server/highlight.js';

/** @type {import('./$types').LayoutServerLoad} */
export async function load({ route }) {
  const { blocks } = await highlighted;
  const prefix = `/src/routes${route.id}/code/`;
  const code = {};

  for (const [path, html] of blocks) {
    if (path.startsWith(prefix)) {
      code[path.slice(prefix.length)] = html;
    }
  }

  return { code };
}
