/**
 * Discovery files for Google Search Console + AI search engines.
 * Writes into public/ (copied to dist by Vite) and can re-copy after build.
 */
import { writeFileSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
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

const pages = [
  { loc: `${SITE}/`, lastmod: today, changefreq: 'weekly', priority: '1.0' },
  { loc: `${SITE}/blog`, lastmod: today, changefreq: 'daily', priority: '0.9' },
  ...posts.map(p => ({
    loc: `${SITE}/blog/${p.slug}`,
    lastmod: p.date,
    changefreq: 'monthly' as const,
    priority: '0.8',
  })),
];

const sitemapPages = `<?xml version="1.0" encoding="UTF-8"?>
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
    return `  <url>
    <loc>${SITE}/blog/${p.slug}</loc>
    <image:image>
      <image:loc>${p.image.startsWith('http') ? p.image : `${SITE}${p.image}`}</image:loc>
      <image:title>${escapeXml(seo.title)}</image:title>
      <image:caption>${escapeXml(seo.description)}</image:caption>
    </image:image>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE}/sitemap-pages.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE}/sitemap-images.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

/** Combined sitemap (GSC often wants one clear URL). */
const sitemapAll = sitemapPages;

const robots = `User-agent: *
Allow: /

# Google
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

# AI / LLM crawlers (AI search & answers)
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${SITE}/sitemap.xml
Sitemap: ${SITE}/sitemap-index.xml
Sitemap: ${SITE}/sitemap-pages.xml
Sitemap: ${SITE}/sitemap-images.xml
`;

const llms = `# Muhammad Moheeb
> Mobile & Backend Team Lead · Hire Flutter developer for Android & iOS apps worldwide.

Muhammad Moheeb builds production Flutter, Dart, Node.js, NestJS and Firebase apps (30+ live on Google Play and the App Store). Hybrid or remote. Contact: code.moheeb@gmail.com · https://moheebdev.github.io/

## Site
- [Home / Portfolio](${SITE}/): Flutter developer portfolio, services, projects, experience
- [Guides](${SITE}/blog): Practical Flutter, mobile, backend, AI and hiring guides
- [RSS feed](${SITE}/rss.xml): Blog RSS for readers and crawlers
- [Sitemap](${SITE}/sitemap.xml): All indexable URLs for Google Search Console

## Guides (individual pages for search)
${posts
  .map(p => {
    const seo = getPostSeo(p);
    return `- [${seo.title}](${SITE}/blog/${p.slug}): ${seo.description}`;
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

URL: ${SITE}/blog/${p.slug}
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
    const link = `${SITE}/blog/${p.slug}`;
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
    <link>${SITE}/blog</link>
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
  'sitemap.xml': sitemapAll,
  'sitemap-pages.xml': sitemapPages,
  'sitemap-images.xml': sitemapImages,
  'sitemap-index.xml': sitemapIndex,
  'robots.txt': robots,
  'llms.txt': llms,
  'llms-full.txt': llmsFull,
  'rss.xml': rss,
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(pub, name), content);
  console.log(`public/${name}`);
}

/** If dist exists (post-vite), mirror discovery files there too. */
const dist = join(root, 'dist');
if (existsSync(dist)) {
  for (const name of Object.keys(files)) {
    copyFileSync(join(pub, name), join(dist, name));
  }
  console.log('mirrored → dist/');
}

console.log(`Discovery: ${pages.length} URLs, ${posts.length} image entries, llms.txt + RSS`);
