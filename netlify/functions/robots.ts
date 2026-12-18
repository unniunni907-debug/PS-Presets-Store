import { buildRobotsTxt } from '../../lib/seoConfig.ts';

function resolveOrigin(event?: { headers?: Record<string, string | undefined> }): string {
  const host = event?.headers?.['x-forwarded-host'] || event?.headers?.host;
  const proto = event?.headers?.['x-forwarded-proto'] || 'https';
  if (host) return `${proto}://${host}`;
  return process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.APP_URL || 'https://pspresetsstore.netlify.app';
}

export async function handler(event?: { headers?: Record<string, string | undefined> }) {
  const origin = resolveOrigin(event);
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
    body: buildRobotsTxt(origin),
  };
}
