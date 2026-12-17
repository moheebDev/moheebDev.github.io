import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

const sectionLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'border-b border-white/10 bg-ink/85 backdrop-blur-lg' : ''
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10">
        <a href="/" className="font-mono text-lg font-bold text-white">
          {'<'}
          <span className="text-accent">Moheeb</span>
          {' />'}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {sectionLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a href="/blog" className="text-sm text-slate-400 transition hover:text-white">
            Blog
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-ink transition hover:bg-emerald-300"
          >
            Hire me
          </a>
        </div>

        <button
          type="button"
          className="text-slate-300 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 px-5 pb-5 md:hidden">
          {sectionLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/blog"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5"
          >
            Blog
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 rounded-full bg-accent px-5 py-3 text-center font-semibold text-ink"
          >
            Hire me
          </a>
        </div>
      )}
    </header>
  );
}
