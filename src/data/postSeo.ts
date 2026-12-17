import type { Post } from './posts';

/** Per-URL SEO for Google Search Console — unique title/description/keywords each page. */
export type PostSeo = {
  /** Browser & SERP title (without brand suffix) */
  title: string;
  description: string;
  keywords: string;
};

const bySlug: Record<string, PostSeo> = {
  'hire-flutter-developer': {
    title: 'How to Hire a Flutter Developer (Remote Worldwide)',
    description:
      'Hire a Flutter developer for Android and iOS: skills to check, portfolio proof, remote delivery, MVP cost factors, and how to brief your first Flutter project.',
    keywords:
      'hire Flutter developer, hire Flutter developer remote, Flutter contractor, cross-platform mobile engineer, Flutter Team Lead, Android iOS developer for hire',
  },
  'cross-platform-mobile-app-development-flutter': {
    title: 'Cross-Platform Mobile App Development with Flutter',
    description:
      'When Flutter is the right choice for Android and iOS vs native or React Native — one codebase, UI performance, plugins, and shipping to both stores.',
    keywords:
      'cross-platform mobile app development, Flutter Android iOS, Flutter vs native, Flutter vs React Native, Dart mobile apps',
  },
  'hire-remote-mobile-app-developer': {
    title: 'How to Hire a Remote Mobile App Developer',
    description:
      'Process for hiring a remote Flutter or mobile app developer: communication, time zones, portfolio checks, contracts, and first sprint expectations.',
    keywords:
      'hire remote mobile app developer, remote Flutter developer, freelance Flutter engineer, remote Android iOS developer',
  },
  'fix-play-store-app-store-rejection': {
    title: 'Fix Google Play or App Store Rejection',
    description:
      'App rejected by Google Play or Apple App Store? Fix login for reviewers, privacy policy, permissions, payments, and target SDK issues that cause rejection.',
    keywords:
      'App Store rejection fix, Google Play rejection, app review rejected, Play Console policy, App Store Connect rejection',
  },
  'fix-flutter-app-crash-white-screen': {
    title: 'Fix Flutter Crash or White Screen',
    description:
      'Flutter app crashes or shows a white screen on launch — debug release-only crashes, OS updates, null errors, and Crashlytics for production fixes.',
    keywords:
      'Flutter white screen, Flutter app crash, Flutter release crash, Flutter null check error, Crashlytics Flutter',
  },
  'fix-slow-flutter-app-and-battery-drain': {
    title: 'Fix Slow Flutter App, Jank and Battery Drain',
    description:
      'Slow Flutter app, UI jank, hot phone and battery drain — profile with DevTools, fix rebuilds, lists, images, and background work that kills performance.',
    keywords:
      'slow Flutter app, Flutter jank, Flutter battery drain, Flutter performance, Flutter DevTools, laggy Flutter list',
  },
  'fix-push-notifications-not-working': {
    title: 'Fix Flutter Push Notifications (FCM & APNs)',
    description:
      'Push notifications not working on Flutter — FCM Android vs APNs iOS, silent after reinstall, foreground-only delivery, and token refresh fixes.',
    keywords:
      'Flutter push notifications not working, FCM Flutter, APNs Flutter, Firebase messaging iOS, push notification fix',
  },
  'fix-flutter-build-failures': {
    title: 'Fix Flutter Build Failed: Gradle, Xcode, CocoaPods',
    description:
      'Flutter build failed with Gradle conflicts, CocoaPods errors, or Xcode signing — common fixes so Android and iOS builds succeed again.',
    keywords:
      'Flutter build failed, Gradle Flutter error, CocoaPods Flutter, Xcode signing Flutter, Flutter iOS build error',
  },
  'fix-api-errors-timeouts-500': {
    title: 'Fix API Timeouts, 401 and 500 Errors in Apps',
    description:
      'Mobile app API timeouts, 401 unauthorized and 500 errors — diagnose backend latency, auth expiry, retries, and how Flutter should handle failures.',
    keywords:
      'API timeout mobile app, 401 error Flutter, 500 API error, REST API mobile, Dio timeout Flutter',
  },
  'fix-firebase-auth-issues': {
    title: 'Fix Firebase Auth: Google, Apple Sign-In, OTP',
    description:
      'Firebase Auth issues with Google Sign-In, Apple Sign in, and phone OTP — SHA-1, revoked tokens, OTP not arriving, and Flutter setup mistakes.',
    keywords:
      'Firebase Auth not working, Google Sign-In Flutter, Apple Sign in Firebase, phone OTP Firebase, SHA-1 Firebase',
  },
  'backend-nestjs-nodejs-for-flutter': {
    title: 'Backend for Flutter: Node.js, NestJS and Firebase',
    description:
      'Choose Firebase-only vs NestJS/Node.js API for Flutter apps — auth, roles, file uploads, and a backend structure that scales with your product.',
    keywords:
      'Flutter backend, NestJS Flutter API, Node.js mobile backend, Firebase vs NestJS, REST API for Flutter',
  },
  'fix-database-indexes-and-slow-queries': {
    title: 'Fix Slow App Database: Indexes and Queries',
    description:
      'App feels slow because of the database — Firestore read costs, MongoDB scans, Postgres without indexes, and backend query fixes that speed the mobile UX.',
    keywords:
      'Firestore slow queries, MongoDB index, Postgres index mobile API, slow database app, Firebase read cost',
  },
  'aso-google-play-app-store-seo': {
    title: 'ASO: Make Your App Findable on Play & App Store',
    description:
      'App Store Optimization for Google Play and Apple — title, subtitle, short description, screenshots and ratings that improve store search visibility.',
    keywords:
      'ASO Google Play, App Store Optimization, Play Store SEO, app listing keywords, ASO screenshots',
  },
  'seo-for-app-landing-pages': {
    title: 'SEO for App Landing Pages That Convert',
    description:
      'Structure an app landing page for SEO and clarity: headline, problem–solution, features, store badges, and keywords that match how users search.',
    keywords:
      'app landing page SEO, mobile app website SEO, Flutter app landing page, app download page keywords',
  },
  'keyword-research-for-apps-and-saas': {
    title: 'Keyword Research for Apps and SaaS Listings',
    description:
      'Choose store and website keywords from how users search — competitor listings, Autocomplete, and phrases that match your Android/iOS product.',
    keywords:
      'app keyword research, Play Store keywords, SaaS keyword research, ASO keyword research',
  },
  'ai-features-in-flutter-apps': {
    title: 'Add AI Features to a Flutter App',
    description:
      'Ship AI in Flutter without the hype — image tools, search, captions, API design, offline vs cloud, and a scoped MVP that users actually use.',
    keywords:
      'AI Flutter app, Flutter OpenAI, AI features mobile app, ML Flutter, ChatGPT Flutter integration',
  },
  'fix-ai-api-cost-and-latency': {
    title: 'Cut AI API Cost and Latency in Mobile Apps',
    description:
      'AI API bills too high or responses too slow — token limits, caching, queues, image sizing, and Flutter UX patterns that keep chat and tools snappy.',
    keywords:
      'AI API cost, OpenAI latency, reduce LLM cost, Flutter AI performance, API caching AI',
  },
  'ai-content-moderation-and-safety': {
    title: 'AI Content Moderation and Store Safety Rules',
    description:
      'User-generated and AI-generated content risks for app stores — moderation, safety filters, reporting, and policy checks before Google Play or Apple review.',
    keywords:
      'AI content moderation, App Store AI policy, UGC moderation mobile, AI safety Flutter app',
  },
  'before-you-hire-an-app-developer': {
    title: 'What to Prepare Before You Hire an App Developer',
    description:
      'Checklist before hiring an app developer: user, problem, must-have features, platforms, budget range, and references so quotes stay accurate.',
    keywords:
      'hire app developer checklist, prepare before hiring developer, mobile app brief, Flutter project brief',
  },
  'what-affects-app-cost': {
    title: 'What Affects Mobile App Cost and Timeline (Complete Guide)',
    description:
      'Complete guide: what affects mobile app cost and timeline — MVP vs full product, screens, auth, payments, chat, maps, AI, admin, Flutter, design polish and maintenance.',
    keywords:
      'mobile app cost, how much does a mobile app cost, Flutter app cost, app development timeline, MVP app cost, hire Flutter developer cost',
  },
  'why-flutter-for-your-app': {
    title: 'Why Flutter Is a Good Choice for Business Apps',
    description:
      'Why businesses pick Flutter for Android and iOS — one codebase, fast UI, plugins, hiring pool, and when native still makes more sense.',
    keywords:
      'why Flutter, Flutter for business app, Flutter Android iOS benefits, choose Flutter framework',
  },
  'publishing-on-google-play-and-app-store': {
    title: 'Publish on Google Play and the App Store',
    description:
      'How publishing works on Google Play and Apple App Store — developer accounts, listings, privacy, review times, and a launch-week checklist.',
    keywords:
      'publish Google Play, App Store publish guide, Play Console release, App Store Connect submit',
  },
  'app-maintenance-after-launch': {
    title: 'App Maintenance After Launch (Flutter Guide)',
    description:
      'Why your Flutter app needs maintenance after launch: Crashlytics, Play Vitals, OS updates, target SDK, plugin upgrades, hotfixes, retainers and a monthly cadence.',
    keywords:
      'app maintenance after launch, Flutter app maintenance, mobile app retainer, Crashlytics monitoring, Play Store target SDK, App Store updates',
  },
};

export function getPostSeo(post: Post): PostSeo {
  const custom = bySlug[post.slug];
  if (custom) return custom;
  return {
    title: post.title,
    description: post.summary,
    keywords: `${post.title}, ${post.tag}, Flutter, mobile app development, Muhammad Moheeb`,
  };
}
