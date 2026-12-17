import type { PostTag } from '../data/posts';

export default function BlogCover({
  tag,
  title,
  image,
  className = '',
  showTitle = false,
}: {
  tag: PostTag;
  title?: string;
  image?: string;
  className?: string;
  /** Detail hero can show title on the photo; list cards keep title in text below. */
  showTitle?: boolean;
}) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-slate-900 ${className}`}>
      {image ? (
        <img
          src={image}
          alt={title ? `${title} cover photo` : `${tag} guide cover photo`}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <span className="inline-block rounded-md bg-black/40 px-2.5 py-1 font-mono text-[10px] tracking-widest text-accent uppercase backdrop-blur-sm">
          {tag}
        </span>
        {showTitle && title ? (
          <p className="mt-2 line-clamp-2 max-w-xl text-lg font-semibold leading-snug text-white drop-shadow-md sm:text-xl">
            {title}
          </p>
        ) : null}
      </div>
    </div>
  );
}
