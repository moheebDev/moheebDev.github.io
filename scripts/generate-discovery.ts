/**
 * Discovery files for Google Search Console + AI search engines.
 * sitemap.xml format matches a flat GarageFlow-style urlset (loc + lastmod + changefreq + priority).
 */
import { writeFileSync, copyFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { posts } from '../src/data/posts';
import { getPostSeo } from '../src/data/postSeo';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const pub = join(root, 'public');
const SITE = 'https://moheebdev.github.io';
const today = new Date().toISOString().slice(0, 10);

mkdirSync(pub, { recursive: true });

/** Trailing-slash URLs like https://garageflowpos.com/sitemap.xml */
function pageUrl(path: string) {
  if (path === '/' || path === '') return `${SITE}/`;
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${SITE}/${clean}/`;
}

const pages = [
  { loc: pageUrl('/'), lastmod: today, changefreq: 'weekly', priority: '1.0' },
  { loc: pageUrl('/blog'), lastmod: today, changefreq: 'weekly', priority: '0.75' },
  ...posts.map(p => ({
    loc: pageUrl(`/blog/${p.slug}`),
    lastmod: p.date || today,
    changefreq: 'monthly' as const,
    priority: '0.65',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const sitemapImages = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${posts
  .map(p => {
    const seo = getPostSeo(p);
    const img = p.image.startsWith('http') ? p.image : `${SITE}${p.image.startsWith('/') ? p.image : `/${p.image}`}`;
    return `  <url>
    <loc>${pageUrl(`/blog/${p.slug}`)}</loc>
    <image:image>
      <image:loc>${img}</image:loc>
      <image:title>${escapeXml(seo.title)}</image:title>
      <image:caption>${escapeXml(seo.description)}</image:caption>
    </image:image>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const robots = `# Muhammad Moheeb — robots.txt
# ${SITE}
#
# Note: a named user-agent group fully replaces the "*" group for that bot,
# so every group below repeats Allow on purpose.

User-agent: *
Allow: /

# --- Search engines ---

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Googlebot-Image
Allow: /

# --- AI assistants and answer engines ---

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: meta-externalagent
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;

const llms = `# Muhammad Moheeb
> Mobile & Backend Team Lead · Hire Flutter developer for Android & iOS apps worldwide.

Muhammad Moheeb builds production Flutter, Dart, Node.js, NestJS and Firebase apps (30+ live on Google Play and the App Store). Hybrid or remote. Contact: code.moheeb@gmail.com · ${SITE}/

## Site
- [Home / Portfolio](${SITE}/): Flutter developer portfolio, services, projects, experience
- [Guides](${pageUrl('/blog')}): Practical Flutter, mobile, backend, AI and hiring guides
- [RSS feed](${SITE}/rss.xml): Blog RSS for readers and crawlers
- [Sitemap](${SITE}/sitemap.xml): All indexable URLs for Google Search Console

## Guides (individual pages for search)
${posts
  .map(p => {
    const seo = getPostSeo(p);
    return `- [${seo.title}](${pageUrl(`/blog/${p.slug}`)}): ${seo.description}`;
  })
  .join('\n')}

## Optional
- [Full guide list with summaries](${SITE}/llms-full.txt)
`;

const llmsFull = `# Muhammad Moheeb — full guide index

${posts
  .map(p => {
    const seo = getPostSeo(p);
    const body = p.body
      .map(b => {
        if (b.type === 'h') return `## ${b.text}`;
        if (b.type === 'p' || b.type === 'tip') return b.text;
        if (b.type === 'list') return b.items.map(i => `- ${i}`).join('\n');
        return '';
      })
      .filter(Boolean)
      .join('\n\n');
    return `# ${seo.title}

URL: ${pageUrl(`/blog/${p.slug}`)}
Keywords: ${seo.keywords}
Date: ${p.date}
Tag: ${p.tag}

${seo.description}

${body}
`;
  })
  .join('\n---\n\n')}
`;

const rssItems = posts
  .slice()
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(p => {
    const seo = getPostSeo(p);
    const link = pageUrl(`/blog/${p.slug}`);
    return `    <item>
      <title>${escapeXml(seo.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${toRfc822(p.date)}</pubDate>
      <description>${escapeXml(seo.description)}</description>
      <category>${escapeXml(p.tag)}</category>
    </item>`;
  })
  .join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Muhammad Moheeb — Flutter, Mobile & Backend Guides</title>
    <link>${pageUrl('/blog')}</link>
    <description>Guides on hiring a Flutter developer, Flutter performance, APIs, Firebase, AI features, and store release.</description>
    <language>en-us</language>
    <lastBuildDate>${toRfc822(today)}</lastBuildDate>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems}
  </channel>
</rss>
`;

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function toRfc822(isoDate: string) {
  const d = new Date(isoDate.length === 10 ? `${isoDate}T12:00:00Z` : isoDate);
  return d.toUTCString();
}

const files: Record<string, string> = {
  'sitemap.xml': sitemapXml,
  'sitemap-images.xml': sitemapImages,
  'robots.txt': robots,
  'llms.txt': llms,
  'llms-full.txt': llmsFull,
  'rss.xml': rss,
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(pub, name), content);
  console.log(`public/${name}`);
}

/** Drop legacy multi-file sitemaps so GSC only sees one clean urlset. */
for (const stale of ['sitemap-index.xml', 'sitemap-pages.xml']) {
  for (const dir of [pub, join(root, 'dist')]) {
    const p = join(dir, stale);
    if (existsSync(p)) {
      unlinkSync(p);
      console.log(`removed ${p}`);
    }
  }
}

const dist = join(root, 'dist');
if (existsSync(dist)) {
  for (const name of Object.keys(files)) {
    copyFileSync(join(pub, name), join(dist, name));
  }
  console.log('mirrored → dist/');
}

console.log(`Discovery: ${pages.length} URLs in sitemap.xml (GarageFlow-style), ${posts.length} image entries`);
