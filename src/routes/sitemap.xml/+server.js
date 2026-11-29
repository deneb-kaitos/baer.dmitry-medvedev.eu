export const prerender = true;

const origin = 'https://baer.dmitry-medvedev.eu';

const paths = [
  '/',
  '/tech/',
  '/psy/',
  '/mgmt/',
  '/rnd/',
  '/legal-notice/',
  '/privacy-policy/'
];

export function GET() {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `	<url><loc>${origin}${path}</loc></url>`),
    '</urlset>',
    ''
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
