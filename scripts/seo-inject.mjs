/** Shared HTML SEO injection for Vite middleware + generate-seo. */

export const SITE = 'https://moheebdev.github.io';

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function stripExistingSeo(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+name="keywords"[^>]*>/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>/gi, '')
    .replace(/<meta\s+name="author"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '')
    .replace(/<meta\s+property="article:[^"]+"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/<script[^>]*id="page-jsonld"[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
}

export function injectHead(html, { title, description, canonical, keywords, type = 'website', jsonLd, noscript, article, image }) {
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE}${image.startsWith('/') ? image : `/${image}`}`
    : `${SITE}/profile.jpg`;
  const articleTags = (article?.tags || [])
    .map(t => `<meta property="article:tag" content="${escapeHtml(t)}" />`)
    .join('\n    ');
  const articleMeta = article
    ? `
    <meta property="article:published_time" content="${escapeHtml(article.published)}" />
    <meta property="article:modified_time" content="${escapeHtml(article.modified)}" />
    <meta property="article:section" content="${escapeHtml(article.section)}" />
    ${articleTags}`
    : '';

  const head = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta name="author" content="Muhammad Moheeb" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:type" content="${escapeHtml(type)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:site_name" content="Muhammad Moheeb" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    ${articleMeta}
    <script type="application/ld+json" id="page-jsonld">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
  `;
  let out = stripExistingSeo(html).replace('</head>', `${head}</head>`);
  if (noscript) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root"></div><noscript><article>${noscript}</article></noscript>`,
    );
  }
  return out;
}

/**
 * @param {string} pathname
 * @param {Array} posts
 * @param {(post: any) => { title: string, description: string, keywords: string }} getSeo
 */
export function seoForPath(pathname, posts, getSeo) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: 'Muhammad Moheeb',
    url: SITE,
    jobTitle: 'Mobile & Backend Team Lead',
  };

  const postMatch = path.match(/^\/blog\/([^/]+)$/);
  if (postMatch) {
    const post = posts.find(p => p.slug === postMatch[1]);
    if (!post) return null;
    const seo = getSeo ? getSeo(post) : { title: post.title, description: post.summary, keywords: post.title };
    const canonical = `${SITE}/blog/${post.slug}`;
    const fullTitle = `${seo.title} | Muhammad Moheeb`;
    const keywordList = seo.keywords.split(',').map(k => k.trim()).filter(Boolean);
    const body = (post.body || [])
      .map(block => {
        if (block.type === 'p' || block.type === 'h' || block.type === 'tip') return block.text;
        if (block.type === 'list') return (block.items || []).map(i => `- ${i}`).join('\n');
        return '';
      })
      .filter(Boolean)
      .join('\n\n');
    return {
      title: fullTitle,
      description: seo.description,
      canonical,
      keywords: seo.keywords,
      type: 'article',
      article: {
        published: post.date,
        modified: post.date,
        section: post.tag,
        tags: keywordList.slice(0, 8),
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/blog` },
              { '@type': 'ListItem', position: 3, name: seo.title, item: canonical },
            ],
          },
          {
            '@type': 'BlogPosting',
            '@id': `${canonical}#article`,
            headline: seo.title,
            description: seo.description,
            datePublished: post.date,
            dateModified: post.date,
            author: person,
            publisher: person,
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
            url: canonical,
            keywords: keywordList,
            articleSection: post.tag,
            inLanguage: 'en',
            image: post.image?.startsWith('http') ? post.image : `${SITE}${post.image}`,
            isAccessibleForFree: true,
          },
        ],
      },
      image: post.image,
      noscript: `<h1>${escapeHtml(seo.title)}</h1><p>${escapeHtml(seo.description)}</p><pre>${escapeHtml(body)}</pre>`,
    };
  }

  if (path === '/blog') {
    return {
      title: 'Flutter, Mobile & Backend Guides | Muhammad Moheeb',
      description:
        'Guides on hiring a Flutter developer, cross-platform mobile app development, Flutter crashes, APIs, Firebase, AI features, and Google Play / App Store release.',
      canonical: `${SITE}/blog`,
      keywords:
        'Flutter guides, hire Flutter developer, mobile app development blog, Flutter crash fix, NestJS Firebase',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Flutter, Mobile & Backend Guides',
        url: `${SITE}/blog`,
        author: person,
      },
      noscript: `<h1>Guides</h1><ul>${posts
        .map(p => `<li><a href="${SITE}/blog/${p.slug}">${escapeHtml(p.title)}</a></li>`)
        .join('')}</ul>`,
    };
  }

  return null;
}
