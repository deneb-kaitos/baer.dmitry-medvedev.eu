export const prerender = true;

const origin = 'https://baer.dmitry-medvedev.eu';

export function GET() {
  const content = [
    '# BAER',
    '',
    '> An independent publication exploring technology, management, research and development.',
    '',
    '## Publications',
    '',
    `- [Technology](${origin}/tech/): Software engineering, computer systems, infrastructure and technology.`,
    `- [Management](${origin}/mgmt/): Management principles, organisational structures and decision-making.`,
    `- [Research and Development](${origin}/rnd/): Research, experimentation and technological innovation.`,
    '',
    '## Optional',
    '',
    `- [Legal Notice](${origin}/legal-notice/): Publisher identification and editorial responsibility.`,
    `- [Privacy Policy](${origin}/privacy-policy/): Personal data processing and privacy practices.`,
    ''
  ].join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
