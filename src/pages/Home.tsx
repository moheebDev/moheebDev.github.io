import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code,
  GraduationCap,
  Globe,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import BlogCover from '../components/BlogCover';
import ProjectCard from '../components/ProjectCard';
import { Pill, Reveal, Section, asset, formatDate } from '../components/ui';
import { posts } from '../data/posts';
import {
  about,
  awards,
  education,
  experience,
  highlights,
  profile,
  services,
  stats,
  techStack,
} from '../data/profile';
import { categories, projects, type Category } from '../data/projects';

const serviceIcons: Record<string, LucideIcon> = {
  mobile: Smartphone,
  website: Globe,
  'custom-web': LayoutTemplate,
  pos: ShoppingCart,
  improve: RefreshCw,
  professional: Wrench,
};

const process = [
  { title: 'Discovery call', text: 'We clarify product type — app, website, POS or upgrade — plus users and goals.' },
  { title: 'Scope and estimate', text: 'A written feature list, milestone plan, timeline and clear price.' },
  { title: 'Design', text: 'Screens in Figma, or I build from your existing brand and designs.' },
  { title: 'Build and demos', text: 'Regular demos on phone or staging so you see progress every milestone.' },
  { title: 'Launch', text: 'Go live: stores, web hosting handoff, or POS rollout with staff training notes.' },
  { title: 'Support', text: 'Fixes, improvements and new features after launch — retainers welcome.' },
];

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            {profile.firstName} <span className="text-accent">{profile.lastName}</span>
          </h1>
          <p className="mt-4 text-2xl font-light text-slate-300 md:text-3xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            Cross-platform mobile app development with Flutter and Dart — Android and iOS from one
            codebase, plus Node.js, NestJS and Firebase. 30+ live apps in government, AI, streaming
            and marketplaces for clients worldwide.
          </p>
          <p className="mt-4 flex items-center gap-2 text-slate-400">
            <MapPin size={18} className="text-accent" />
            Clients worldwide · based in {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-emerald-300"
            >
              <MessageCircle size={18} />
              Let's chat
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              See my work
              <ArrowRight size={18} />
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {stats.map(stat => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-3xl font-bold text-white">{stat.value}</dd>
                <dd className="mt-1 text-xs tracking-wider text-slate-500 uppercase">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-accent/40" />
          <img
            src={asset('profile.jpg')}
            alt={`${profile.firstName} ${profile.lastName}`}
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-ink/90 px-5 py-4 shadow-xl backdrop-blur">
            <p className="text-sm text-slate-400">Currently</p>
            <p className="font-semibold text-white">Mobile & Backend Team Lead @ Arure</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="Hello! I'm Muhammad Moheeb">
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal className="space-y-5 text-lg leading-relaxed text-slate-300">
          {about.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            <Mail size={18} />
            {profile.email}
          </a>
        </Reveal>
        <Reveal>
          <ul className="space-y-3">
            {highlights.map(item => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-300"
              >
                <Check size={20} className="mt-0.5 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Professional services I offer"
      intro="Complete mobile apps, websites, POS systems, custom web builds, and upgrades for your current system — hybrid or remote for clients worldwide."
      className="bg-white/[0.02]"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(service => {
          const Icon = serviceIcons[service.id] ?? Wrench;
          return (
            <Reveal key={service.id}>
              <div className="h-full rounded-2xl border border-white/10 bg-ink p-6 transition hover:border-accent/35">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{service.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-20">
        <h3 className="text-2xl font-bold text-white">How I work</h3>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-white/10 p-6">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h4 className="mt-2 font-semibold text-white">{step.title}</h4>
              <p className="mt-2 text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

function TechStack() {
  return (
    <Section id="tech" eyebrow="Tech stack" title="Tools I use every day">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map(group => (
          <Reveal key={group.group}>
            <div className="h-full rounded-2xl border border-white/10 p-6">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                <Code size={18} className="text-accent" />
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected live apps"
      intro={`${projects.length} of the 30+ apps I've worked on, all live on Google Play or the App Store.`}
      className="bg-white/[0.02]"
    >
      <div className="mb-10 flex flex-wrap gap-2">
        {(['All', ...categories] as const).map(category => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === category
                ? 'bg-accent text-ink'
                : 'border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(project => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <ol className="relative space-y-8 border-l border-white/10 pl-8">
            {experience.map(job => (
              <li key={`${job.company}-${job.role}-${job.period}`} className="relative">
                <span className="absolute top-1.5 -left-[2.4rem] flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-ink" />
                <p className="font-mono text-sm text-accent">{job.period}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{job.role}</h3>
                <p className="mt-1 flex items-center gap-2 text-slate-400">
                  <Briefcase size={16} />
                  {job.company}, {job.place}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <GraduationCap size={20} className="text-accent" />
              Education
            </h3>
            <ul className="space-y-3">
              {education.map(item => (
                <li key={item.degree} className="rounded-xl border border-white/10 p-4">
                  <p className="font-medium text-white">{item.degree}</p>
                  <p className="text-sm text-slate-400">
                    {[item.school, item.status].filter(Boolean).join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h3 id="award" className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Award size={20} className="text-accent" />
              Awards
            </h3>
            <ul className="space-y-3">
              {awards.map(item => (
                <li key={item.title} className="flex items-center gap-4 rounded-xl border border-white/10 p-4">
                  <span className="font-mono text-xl font-bold text-accent">{item.count}</span>
                  <span className="text-slate-300">{item.title}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function BlogPreview() {
  return (
    <Section
      id="blog"
      eyebrow="Guides"
      title="Mobile, Flutter, backend and AI"
      intro="Practical notes on shipping and fixing apps — Flutter, APIs, store release and AI features."
      className="bg-white/[0.02]"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map(post => (
          <Reveal key={post.slug}>
            <a
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink transition hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                <BlogCover tag={post.tag} title={post.title} image={post.image} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-medium tracking-wider text-accent uppercase">
                  {post.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-slate-400">{post.summary}</p>
                <p className="mt-5 text-sm text-slate-500">
                  {formatDate(post.date)} · {post.readMinutes} min read
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <a
        href="/blog"
        className="mt-10 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
      >
        <BookOpen size={18} />
        Read all {posts.length} guides
      </a>
    </Section>
  );
}

function Contact() {
  const items = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: `${profile.phone} (call)`, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    {
      icon: MessageCircle,
      label: `${profile.whatsappDisplay} (WhatsApp)`,
      href: profile.whatsapp,
    },
    { icon: MapPin, label: `Clients worldwide · based in ${profile.location}`, href: undefined },
  ];

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mx-auto max-w-4xl rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/15 via-transparent to-transparent p-8 text-center md:p-14">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Have an app idea or a role to fill?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          I'm open to mobile developer roles and freelance projects. Tell me about it.
        </p>
        <ul className="mt-8 flex flex-col items-center gap-3">
          {items.map(({ icon: Icon, label, href }) => (
            <li key={label} className="flex items-center gap-3 text-slate-300">
              <Icon size={18} className="text-accent" />
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {label}
                </a>
              ) : (
                label
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-emerald-300"
          >
            <MessageCircle size={18} />
            WhatsApp me
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            <Mail size={18} />
            Send an email
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechStack />
      <Projects />
      <Experience />
      <BlogPreview />
      <Contact />
    </>
  );
}
