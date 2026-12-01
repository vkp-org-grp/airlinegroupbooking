import { site } from '@/data/site';

// Search, AI, social preview, SEO tool and other crawlers. "*" already allows
// them; naming them makes the choice explicit. To block one, remove it here and
// give it its own rule with disallow: '/'.
export const NAMED_CRAWLERS = [
  'Googlebot',
  'Googlebot-Image',
  'Googlebot-News',
  'Googlebot-Video',
  'GoogleOther',
  'Google-Extended',
  'Bingbot',
  'BingPreview',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'Slurp',
  'Baiduspider',
  'YandexBot',
  'Sogou',
  'Exabot',
  'Qwantify',
  'SeznamBot',
  'NaverBot',
  'PetalBot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'meta-externalagent',
  'meta-webindexer',
  'meta-externalfetcher',
  'Amazonbot',
  'Bytespider',
  'CCBot',
  'cohere-ai',
  'AI2Bot',
  'MistralAI-Index',
  'YouBot',
  'facebookexternalhit',
  'Facebot',
  'Twitterbot',
  'LinkedInBot',
  'Slackbot',
  'Discordbot',
  'TelegramBot',
  'Pinterestbot',
  'redditbot',
  'AhrefsBot',
  'AhrefsSiteAudit',
  'SemrushBot',
  'SemrushBot-SA',
  'MJ12bot',
  'DotBot',
  'rogerbot',
  'BLEXBot',
  'DataForSeoBot',
  'serpstatbot',
  'Screaming Frog SEO Spider',
  'ia_archiver',
  'Diffbot',
  'Feedly',
];

export default function robots() {
  // /api/ only handles form submissions, so there is nothing to crawl there.
  // A crawler follows only the most specific group that names it, so both
  // groups need the same disallow.
  const access = { allow: '/', disallow: '/api/' };
  return {
    rules: [
      { userAgent: '*', ...access },
      { userAgent: NAMED_CRAWLERS, ...access },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
