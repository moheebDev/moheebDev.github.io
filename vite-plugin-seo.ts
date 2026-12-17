import type { Plugin, Connect } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { injectHead, seoForPath } from './scripts/seo-inject.mjs';

type PostLite = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tag: string;
  body: Array<{ type: string; text?: string; items?: string[] }>;
};

async function loadPosts(): Promise<PostLite[]> {
  const mod = await import('./src/data/posts.ts');
  return mod.posts as PostLite[];
}

async function loadGetSeo() {
  const mod = await import('./src/data/postSeo.ts');
  return mod.getPostSeo as (post: PostLite) => {
    title: string;
    description: string;
    keywords: string;
  };
}

function htmlMiddleware(getHtml: () => Promise<string>): Connect.NextHandleFunction {
  return async (req, res, next) => {
    try {
      const url = (req.url || '/').split('?')[0];
      if (!url.startsWith('/blog')) return next();
      if (url.includes('.') && !url.endsWith('.html')) return next();

      const accept = req.headers.accept || '';
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      if (accept.includes('text/css') || accept.includes('application/javascript')) return next();

      const posts = await loadPosts();
      const getSeo = await loadGetSeo();
      const seo = seoForPath(url.replace(/\/index\.html$/, ''), posts, getSeo);
      if (!seo) return next();

      let html = await getHtml();
      html = injectHead(html, seo as any);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(html);
    } catch (err) {
      next(err as Error);
    }
  };
}

export function seoPagesPlugin(root: string): Plugin {
  const indexPath = resolve(root, 'index.html');

  return {
    name: 'seo-pages',
    configureServer(server) {
      server.middlewares.use(
        htmlMiddleware(async () => {
          const raw = readFileSync(indexPath, 'utf8');
          return server.transformIndexHtml('/blog', raw);
        }),
      );
    },
    configurePreviewServer(server) {
      server.middlewares.use(
        htmlMiddleware(async () => readFileSync(resolve(root, 'dist/index.html'), 'utf8')),
      );
    },
  };
}
