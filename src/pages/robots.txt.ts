import { sitio } from '../data/sitio';

// Buscadores y asistentes de IA con acceso completo (SEO, AEO y GEO).
const bots = ['*', 'Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot-Extended'];

export const GET = () =>
  new Response(`${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${sitio.url}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
