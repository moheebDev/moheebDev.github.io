/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Nav from './components/Nav';
import { BlogList, BlogPost } from './pages/Blog';
import Home from './pages/Home';
import { posts } from './data/posts';
import { getPostSeo } from './data/postSeo';
import { articleSeo, blogIndexSeo, homeSeo } from './lib/seo';

function getPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function navigate(to: string) {
  if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
    window.location.href = to;
    return;
  }

  if (to.startsWith('/#')) {
    const section = to.slice(2);
    const onHome = (window.location.pathname.replace(/\/+$/, '') || '/') === '/';
    if (!onHome) {
      window.location.assign(`/#${section}`);
      return;
    }
    window.history.pushState({}, '', `/#${section}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    document.getElementById(section)?.scrollIntoView();
    return;
  }

  if (to.startsWith('#') && !to.startsWith('#/')) {
    const section = to.slice(1);
    window.location.hash = section;
    document.getElementById(section)?.scrollIntoView();
    return;
  }

  const next = to;
  if (next !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.pushState({}, '', next);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}

export { navigate };

export default function App() {
  const [path, setPath] = useState(getPath);
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    // Legacy hash blog URLs → real paths for SEO
    const legacy = window.location.hash.match(/^#\/blog(?:\/(.+))?$/);
    if (legacy) {
      const next = legacy[1] ? `/blog/${legacy[1]}` : '/blog';
      window.history.replaceState({}, '', next);
      setPath(getPath());
      setHash('');
    }

    const onPop = () => {
      setPath(getPath());
      setHash(window.location.hash);
    };
    const onHash = () => setHash(window.location.hash);

    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHash);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http')) {
        return;
      }
      if (href.startsWith('#')) {
        return;
      }
      event.preventDefault();
      navigate(href);
    };
    document.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const blogMatch = path.match(/^\/blog(?:\/([^/]+))?$/);
  const postSlug = blogMatch?.[1];
  const post = postSlug ? posts.find(p => p.slug === postSlug) : undefined;
  const isBlogIndex = path === '/blog';
  const isBlogPost = Boolean(postSlug);

  useEffect(() => {
    if (post) {
      const seo = getPostSeo(post);
      articleSeo({
        title: seo.title,
        description: seo.description,
        slug: post.slug,
        date: post.date,
        tag: post.tag,
        keywords: seo.keywords,
        image: post.image,
      });
      window.scrollTo(0, 0);
      return;
    }
    if (isBlogIndex) {
      blogIndexSeo();
      window.scrollTo(0, 0);
      return;
    }
    homeSeo();
    if (hash.length > 1 && !hash.startsWith('#/')) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    }
  }, [path, hash, post, isBlogIndex]);

  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        {post ? (
          <BlogPost post={post} />
        ) : isBlogPost ? (
          <BlogList />
        ) : isBlogIndex ? (
          <BlogList />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </div>
  );
}
