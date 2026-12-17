import {
  DEFAULT_DESCRIPTION,
  DEFAULT_IMAGE,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from './site';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function applySeo({
  title,
  description,
  path,
  keywords = DEFAULT_KEYWORDS,
  type = 'website',
  image = DEFAULT_IMAGE,
  jsonLd,
}: PageSeo) {
  const url = absoluteUrl(path);
  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', keywords);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);
  upsertLink('canonical', url);

  const graph = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  upsertJsonLd('page-jsonld', {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: 'Mobile & Backend Team Lead',
        email: 'mailto:code.moheeb@gmail.com',
        sameAs: [
          'https://www.linkedin.com/in/moheebdev/',
          'https://github.com/moheebDev/',
        ],
      },
      ...graph,
    ],
  });
}

export function homeSeo() {
  applySeo({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: '/',
    keywords: DEFAULT_KEYWORDS,
    type: 'website',
    jsonLd: {
      '@type': 'ProfilePage',
      url: SITE_URL,
      name: DEFAULT_TITLE,
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
  });
}

export function blogIndexSeo() {
  applySeo({
    title: `Flutter, Mobile & Backend Guides | ${SITE_NAME}`,
    description:
      'Guides on hiring a Flutter developer, cross-platform mobile app development, Flutter crashes, APIs, Firebase, AI features, and Google Play / App Store release — by Muhammad Moheeb.',
    path: '/blog',
    keywords:
      'Flutter guides, hire Flutter developer, mobile app development blog, Flutter crash fix, NestJS Firebase, App Store rejection, Muhammad Moheeb blog',
    jsonLd: {
      '@type': 'CollectionPage',
      name: 'Flutter, Mobile & Backend Guides',
      url: absoluteUrl('/blog'),
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  });
}

export function articleSeo(input: {
  title: string;
  description: string;
  slug: string;
  date: string;
  keywords: string;
  tag: string;
  image?: string;
}) {
  const path = `/blog/${input.slug}`;
  const url = absoluteUrl(path);
  const fullTitle = `${input.title} | ${SITE_NAME}`;
  const image = input.image
    ? input.image.startsWith('http')
      ? input.image
      : absoluteUrl(input.image)
    : DEFAULT_IMAGE;

  applySeo({
    title: fullTitle,
    description: input.description,
    path,
    keywords: input.keywords,
    type: 'article',
    image,
    jsonLd: [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: absoluteUrl('/blog') },
          { '@type': 'ListItem', position: 3, name: input.title, item: url },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: input.title,
        description: input.description,
        datePublished: input.date,
        dateModified: input.date,
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        keywords: input.keywords.split(',').map(k => k.trim()),
        articleSection: input.tag,
        inLanguage: 'en',
        image: image.startsWith('http') ? image : absoluteUrl(image),
        isAccessibleForFree: true,
      },
    ],
  });

  upsertMeta('name', 'author', SITE_NAME);
  upsertMeta('property', 'article:published_time', input.date);
  upsertMeta('property', 'article:modified_time', input.date);
  upsertMeta('property', 'article:section', input.tag);
  document.head.querySelectorAll('meta[property="article:tag"]').forEach(el => el.remove());
  input.keywords.split(',').slice(0, 8).forEach(tag => {
    const t = tag.trim();
    if (!t) return;
    const el = document.createElement('meta');
    el.setAttribute('property', 'article:tag');
    el.setAttribute('content', t);
    document.head.appendChild(el);
  });
}
