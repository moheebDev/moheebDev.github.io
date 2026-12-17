import { useMemo, useState } from 'react';
import { ArrowLeft, Clock, MessageCircle } from 'lucide-react';
import BlogCover from '../components/BlogCover';
import { Reveal, formatDate } from '../components/ui';
import { postTags, posts, type Block, type Post, type PostTag } from '../data/posts';
import { profile } from '../data/profile';

export function BlogList() {
  const [filter, setFilter] = useState<PostTag | 'All'>('All');
  const visible = useMemo(
    () => (filter === 'All' ? posts : posts.filter(p => p.tag === filter)),
    [filter],
  );
  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <section className="px-5 pt-28 pb-20 sm:px-8 md:px-10 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">Guides</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl">
            Mobile, Flutter, backend and AI
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
            Practical guides from shipping 30+ live apps — crashes, APIs, frameworks, store release
            and AI features.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {postTags.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === tag
                  ? 'bg-accent text-ink'
                  : 'border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {featured && (
          <Reveal className="mt-10">
            <a
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition hover:border-accent/40 lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] min-h-[220px] lg:min-h-[340px]">
                <BlogCover tag={featured.tag} title={featured.title} image={featured.image} />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span className="font-medium tracking-wider text-accent uppercase">
                    {featured.tag}
                  </span>
                  <span>{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {featured.readMinutes} min
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-snug text-white group-hover:text-accent sm:text-3xl md:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-relaxed text-slate-400">{featured.summary}</p>
                <span className="mt-6 font-semibold text-accent">Read guide →</span>
              </div>
            </a>
          </Reveal>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map(post => (
            <Reveal key={post.slug}>
              <a
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                  <BlogCover tag={post.tag} title={post.title} image={post.image} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium tracking-wider text-accent uppercase">
                      {post.tag}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readMinutes} min
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg leading-snug font-semibold text-white group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {post.summary}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-16 text-center text-slate-500">No guides in this category yet.</p>
        )}
      </div>
    </section>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'h':
      return (
        <h2 className="mt-8 mb-2 text-xl font-semibold tracking-tight text-white first:mt-0 sm:text-2xl">
          {block.text}
        </h2>
      );
    case 'list':
      return (
        <ul className="mt-3 mb-1 list-disc space-y-2 pl-5 text-slate-300 marker:text-accent">
          {block.items.map(item => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      );
    case 'tip':
      return (
        <p className="mt-8 rounded-xl border border-accent/25 bg-accent/10 px-4 py-3.5 leading-relaxed text-slate-200 sm:px-5">
          {block.text}
        </p>
      );
    default:
      return <p className="mt-4 leading-relaxed text-slate-300 first:mt-0">{block.text}</p>;
  }
}

export function BlogPost({ post }: { post: Post }) {
  const others = posts.filter(p => p.slug !== post.slug && p.tag === post.tag).slice(0, 2);
  const fallback = posts.filter(p => p.slug !== post.slug).slice(0, 2);
  const related = others.length ? others : fallback;

  return (
    <article className="px-3 pt-24 pb-16 sm:px-4 md:px-5 md:pt-28 md:pb-20">
      <div className="mx-auto w-full max-w-6xl">
        <a
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-accent"
        >
          <ArrowLeft size={16} />
          All guides
        </a>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="font-medium tracking-wider text-accent uppercase">{post.tag}</span>
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {post.readMinutes} min read
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl md:text-[2.75rem] md:leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{post.summary}</p>
        </header>

        <div className="mt-6 overflow-hidden rounded-xl border border-white/10 sm:rounded-2xl">
          <div className="relative aspect-[2.2/1] max-h-[300px] min-h-[160px] w-full">
            <BlogCover tag={post.tag} title={post.title} image={post.image} showTitle />
          </div>
        </div>

        <div className="mt-8 max-w-none text-base leading-relaxed sm:text-[1.05rem]">
          {post.body.map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent p-5 sm:p-6">
          <p className="text-lg font-semibold text-white">Need help with your app?</p>
          <p className="mt-2 leading-relaxed text-slate-400">
            Message me with your idea, error, or store email — I work with clients worldwide,
            hybrid or remote.
          </p>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-emerald-300"
          >
            <MessageCircle size={18} />
            WhatsApp me
          </a>
        </div>

        <div className="mt-12">
          <p className="mb-4 font-semibold text-white">More guides</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map(p => (
              <a
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group overflow-hidden rounded-xl border border-white/10 transition hover:border-accent/40"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <BlogCover tag={p.tag} title={p.title} image={p.image} />
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium tracking-wider text-accent uppercase">
                    {p.tag}
                  </span>
                  <p className="mt-2 font-semibold leading-snug text-white group-hover:text-accent">
                    {p.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
