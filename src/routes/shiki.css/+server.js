import { highlighted } from '#lib/server/highlight.js';

export const prerender = true;

export async function GET() {
  const { css } = await highlighted;

  return new Response(css, {
    headers: {
      'Content-Type': 'text/css; charset=utf-8'
    }
  });
}
