import { ArrowUpRight } from 'lucide-react';
import type { Category, Project } from '../data/projects';
import { asset } from './ui';

const glow: Record<Category, string> = {
  Government: 'from-emerald-500/25',
  AI: 'from-violet-500/25',
  Social: 'from-pink-500/25',
  Marketplace: 'from-amber-500/25',
  Streaming: 'from-sky-500/25',
  Lifestyle: 'from-lime-500/25',
};

const src = (path: string) => (path.startsWith('http') ? path : asset(path));

function initials(name: string) {
  return name
    .split(/[\s:|,]+/)
    .filter(word => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');
}

function Phone({ url, alt, className }: { url: string; alt: string; className: string }) {
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={`absolute bottom-0 aspect-[9/19] rounded-t-2xl border border-b-0 border-white/15 object-cover object-top shadow-2xl shadow-black/60 transition duration-500 ${className}`}
    />
  );
}

function Preview({ project }: { project: Project }) {
  const shots = project.screenshots ?? [];

  if (project.banner) {
    return (
      <img
        src={src(project.banner)}
        alt={`${project.name} banner`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  }

  if (shots.length > 0) {
    const [first, second, third] = shots;
    return (
      <div className="relative h-full w-full overflow-hidden">
        {second && (
          <Phone
            url={second}
            alt={`${project.name} screenshot`}
            className="left-[14%] w-[22%] translate-y-[38%] -rotate-6 opacity-80 group-hover:translate-y-[30%]"
          />
        )}
        {third && (
          <Phone
            url={third}
            alt={`${project.name} screenshot`}
            className="right-[14%] w-[22%] translate-y-[38%] rotate-6 opacity-80 group-hover:translate-y-[30%]"
          />
        )}
        <Phone
          url={first}
          alt={`${project.name} screenshot`}
          className="left-1/2 z-10 w-[26%] -translate-x-1/2 translate-y-[22%] group-hover:translate-y-[14%]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-ink/90 to-transparent" />
      </div>
    );
  }

  if (project.image) {
    return (
      <img
        src={src(project.image)}
        alt={`${project.name} preview`}
        loading="lazy"
        className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-mono text-5xl font-bold text-white/80">{initials(project.name)}</span>
    </div>
  );
}

function StoreLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition hover:border-accent hover:text-accent"
    >
      {label}
      <ArrowUpRight size={14} />
    </a>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-accent/40">
      <div
        className={`relative aspect-[2/1] overflow-hidden border-b border-white/10 bg-gradient-to-b ${glow[project.category]} via-ink/40 to-ink`}
      >
        <Preview project={project} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          {project.icon && (
            <img
              src={src(project.icon)}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10"
            />
          )}
          <div>
            <h3 className="text-lg leading-snug font-semibold text-white">{project.name}</h3>
            <p className="text-xs font-medium tracking-wider text-accent uppercase">
              {project.category}
            </p>
          </div>
        </div>
        {project.role && <p className="mt-2 text-sm font-medium text-accent">{project.role}</p>}
        <p className="mt-3 flex-1 text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.playStore && <StoreLink href={project.playStore} label="Play Store" />}
          {project.appStore && <StoreLink href={project.appStore} label="App Store" />}
          {project.website && <StoreLink href={project.website} label="Website" />}
        </div>
      </div>
    </article>
  );
}
