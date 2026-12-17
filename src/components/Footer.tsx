import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const socials = [
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'WhatsApp', href: profile.whatsapp, icon: MessageCircle },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <footer className="border-t border-white/10 px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}. {profile.title},{' '}
            {profile.location}.
          </p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-600 md:justify-start">
            <a href="/sitemap.xml" className="hover:text-accent">
              Sitemap
            </a>
            <a href="/rss.xml" className="hover:text-accent">
              RSS
            </a>
            <a href="/llms.txt" className="hover:text-accent">
              llms.txt
            </a>
            <a href="/robots.txt" className="hover:text-accent">
              robots.txt
            </a>
          </p>
        </div>
        <div className="flex gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-accent hover:text-accent"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
