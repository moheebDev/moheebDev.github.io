import { mkdirSync, readFileSync, writeFileSync, copyFileSync, existsSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { posts } from '../src/data/posts';
import { getPostSeo } from '../src/data/postSeo';
import { injectHead, seoForPath } from './seo-inject.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');
const pub = join(root, 'public');

if (!existsSync(dist)) {
  console.error('dist/ missing — run vite build first');
  process.exit(1);
}

const shell = readFileSync(join(dist, 'index.html'), 'utf8');

function writePage(pathname: string, outFile: string) {
  const seo = seoForPath(pathname, posts, getPostSeo);
  if (!seo) throw new Error(`No SEO for ${pathname}`);
  mkdirSync(dirname(outFile), { recursive: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  writeFileSync(outFile, injectHead(shell, seo as any));
}

writePage('/blog', join(dist, 'blog', 'index.html'));
for (const post of posts) {
  writePage(`/blog/${post.slug}`, join(dist, 'blog', post.slug, 'index.html'));
}

copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));

const discovery = [
  'sitemap.xml',
  'sitemap-images.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'rss.xml',
];
for (const name of discovery) {
  const src = join(pub, name);
  if (existsSync(src)) copyFileSync(src, join(dist, name));
}
for (const stale of ['sitemap-index.xml', 'sitemap-pages.xml']) {
  const p = join(dist, stale);
  if (existsSync(p)) unlinkSync(p);
}

console.log(`SEO pages: ${posts.length} posts + /blog + 404 + discovery files`);
