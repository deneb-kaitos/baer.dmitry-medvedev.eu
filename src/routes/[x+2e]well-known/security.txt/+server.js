export const prerender = true;

const origin = 'https://baer.dmitry-medvedev.eu';

export function GET() {
  const expires = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000);

  const content = [
    `Contact: ${origin}/legal-notice/`,
    `Expires: ${expires.toISOString()}`,
    `Canonical: ${origin}/.well-known/security.txt`,
    'Preferred-Languages: en',
    ''
  ].join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
