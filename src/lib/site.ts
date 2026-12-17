export const SITE_URL = 'https://moheebdev.github.io';
export const SITE_NAME = 'Muhammad Moheeb';
export const DEFAULT_TITLE =
  'Muhammad Moheeb | Hire Flutter Developer · Mobile & Backend Team Lead';
export const DEFAULT_DESCRIPTION =
  'Hire a Flutter developer and Mobile & Backend Team Lead for Android and iOS apps worldwide. Flutter, Dart, Node.js, NestJS, Firebase, AI features, Google Play and App Store — 30+ live apps, hybrid or remote.';
export const DEFAULT_IMAGE = `${SITE_URL}/profile.jpg`;
export const DEFAULT_KEYWORDS =
  'hire Flutter developer, Flutter developer, cross-platform mobile app development, Android iOS developer, remote Flutter engineer, Mobile Backend Team Lead, Node.js NestJS Firebase, Google Play App Store, AI mobile app, Muhammad Moheeb';

export function absoluteUrl(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '/' : clean.replace(/\/$/, '')}`;
}

export function homeSection(id: string) {
  if (typeof window !== 'undefined' && window.location.pathname === '/') {
    return `#${id}`;
  }
  return `/#${id}`;
}
