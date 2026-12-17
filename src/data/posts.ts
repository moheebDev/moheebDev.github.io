import { expandedBodies } from './expandedBodies';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'tip'; text: string };

export type PostTag = 'Mobile' | 'Flutter' | 'Backend' | 'AI' | 'Fixes' | 'Hiring';

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readMinutes: number;
  tag: PostTag;
  image: string;
  body: Block[];
};

export const postTags: Array<PostTag | 'All'> = [
  'All',
  'Mobile',
  'Flutter',
  'Backend',
  'AI',
  'Fixes',
  'Hiring',
];

const tip = (text: string): Block => ({ type: 'tip', text });

const postsRaw: Post[] = [
  {
    slug: 'hire-flutter-developer',
    title: 'How to hire a Flutter developer',
    summary:
      'A complete guide for startups and companies worldwide: how to hire a Flutter developer or cross-platform mobile engineer, what skills to verify, remote delivery, cost factors and how to start an MVP.',
    date: '2026-12-17',
    readMinutes: 10,
    tag: 'Hiring',
    image:
      '/blog-covers/photos/hire-flutter-developer.jpg',
    body: [
      {
        type: 'p',
        text: 'Searching for how to hire a Flutter developer, a cross-platform mobile app developer, or a remote Flutter engineer for Android and iOS? Hire on proof, not promises. You need production apps on Google Play and the App Store, clear English communication across time zones, and a developer who can own Flutter UI plus APIs when needed. I am Muhammad Moheeb — Mobile & Backend Team Lead with 5+ years of experience, 30+ live apps, and freelance or contract work for clients worldwide.',
      },
      {
        type: 'p',
        text: 'This guide covers what a Senior Flutter developer or Team Lead should demonstrate, how remote Flutter development works for startups and agencies, and how to brief your first mobile app MVP so estimates stay accurate.',
      },
      { type: 'h', text: 'Why companies hire Flutter developers' },
      {
        type: 'p',
        text: 'Flutter (with Dart) is a leading framework for cross-platform mobile app development. One codebase targets Android and iOS, which cuts cost versus two native teams while keeping high UI performance. Teams also hire Flutter developers for faster MVPs, shared design systems, and easier maintenance after launch on both stores.',
      },
      {
        type: 'list',
        items: [
          'Startup MVP and product validation on Android and iOS',
          'Marketplace, social, fintech, AI utility and business apps',
          'Agencies that need a reliable Flutter contractor or Team Lead',
          'Companies migrating from separate native apps to one Flutter codebase',
        ],
      },
      { type: 'h', text: 'Skills to verify beyond Flutter widgets' },
      {
        type: 'p',
        text: 'A professional Flutter developer should be comfortable with state management, navigation, offline storage and platform channels. For many products you also want backend experience: REST APIs, Node.js or NestJS, Firebase Auth, Firestore, push notifications (FCM and APNs), payments and CI/CD for Play Console and App Store Connect.',
      },
      {
        type: 'list',
        items: [
          'Flutter and Dart for production Android and iOS apps',
          'Google Play and Apple App Store release experience',
          'REST APIs, authentication, Node.js, NestJS or Firebase',
          'Real-time features: chat, voice/video, live streaming',
          'Maps, live tracking, payments, AI features or NFC when relevant',
          'Crash reporting, performance tuning and post-launch maintenance',
        ],
      },
      { type: 'h', text: 'What a strong Flutter portfolio must show' },
      {
        type: 'list',
        items: [
          'Live Google Play and App Store links — not only GitHub demos',
          'Clear product types: marketplace, AI tools, streaming, government or lifestyle',
          'Honest role: feature developer, Team Lead or backend ownership',
          'Evidence of hard modules: maps, chat, payments, AI, offline sync',
        ],
      },
      {
        type: 'p',
        text: 'Browse the selected live apps on this portfolio. When you evaluate any Flutter freelancer or mobile Team Lead, ask for store URLs and one story about a rejection or production crash they fixed.',
      },
      { type: 'h', text: 'Hiring a remote Flutter developer worldwide' },
      {
        type: 'p',
        text: 'Most teams hire Flutter developers remotely. Success depends on process: overlap hours, a shared board (Jira, Notion or ClickUp), weekly test builds on real devices, and written milestones. Clear English and predictable demos matter more than being in the same city.',
      },
      {
        type: 'list',
        items: [
          'Weekly or bi-weekly demo builds on your phone',
          'Written scope: must-have MVP vs later features',
          'You own Play Console, App Store Connect, domains and the repository',
          'Crash monitoring and a simple maintenance plan after launch',
        ],
      },
      { type: 'h', text: 'Cost and timeline factors' },
      {
        type: 'p',
        text: 'Mobile app development cost depends on screens, login methods, payments, admin panels, AI or realtime modules, and design polish. A focused Flutter MVP reaches both stores faster than a vague “build everything” request. Ask for milestones tied to testable builds, not only hours.',
      },
      { type: 'h', text: 'How to start your project' },
      {
        type: 'p',
        text: 'Send a short brief: who the user is, the main problem, must-have features, Android/iOS, and target month. A discovery call turns that into a feature list, timeline and quote — whether you are a startup, agency or enterprise team anywhere in the world looking to hire a Flutter developer or Mobile & Backend Team Lead.',
      },
      tip(
        'Ready to hire a Flutter developer for a worldwide remote project? Email code.moheeb@gmail.com or WhatsApp from the contact section — hybrid or remote.',
      ),
    ],
  },
  {
    slug: 'cross-platform-mobile-app-development-flutter',
    title: 'Cross-platform mobile app development with Flutter',
    summary:
      'When Flutter is the right choice for Android and iOS, how it compares to native, and what a professional delivery looks like from MVP to store release.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/cross-platform-mobile-app-development-flutter.jpg',
    body: [
      {
        type: 'p',
        text: 'Cross-platform mobile app development with Flutter lets product teams ship Android and iOS apps from one Dart codebase. For startups and companies that need speed without sacrificing UI quality, Flutter is often the best fit versus maintaining two native projects in Kotlin and Swift.',
      },
      { type: 'h', text: 'When Flutter fits' },
      {
        type: 'list',
        items: [
          'Consumer and business apps with custom UI on both stores',
          'MVP launches that must reach Android and iOS together',
          'Products with APIs, Firebase, chat, maps or AI features',
          'Teams that want one design system and one release pipeline',
        ],
      },
      { type: 'h', text: 'Flutter vs native (Kotlin / Swift)' },
      {
        type: 'p',
        text: 'Native Android and iOS still win for extreme platform-specific hardware or OS experiments. For most marketplace, social, fintech tracker, POS companion and AI utility apps, a Senior Flutter developer delivers comparable UX with lower long-term cost. Many teams also keep light Kotlin or Swift knowledge for plugins and store edge cases.',
      },
      { type: 'h', text: 'Professional Flutter delivery' },
      {
        type: 'list',
        items: [
          'Architecture that scales: clean features, testable state, solid navigation',
          'CI builds, Crashlytics, and performance profiling before release',
          'Google Play and App Store submission, privacy labels and review fixes',
          'Backend alignment: REST, Node.js, NestJS or Firebase',
        ],
      },
      tip(
        'Planning cross-platform mobile app development? I ship Flutter apps end to end for clients worldwide — code.moheeb@gmail.com.',
      ),
    ],
  },
  {
    slug: 'hire-remote-mobile-app-developer',
    title: 'How to hire a remote mobile app developer',
    summary:
      'Process, communication and portfolio checks for hiring a remote Flutter or mobile engineer — for startups, agencies and product companies worldwide.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Hiring',
    image:
      '/blog-covers/photos/hire-remote-mobile-app-developer.jpg',
    body: [
      {
        type: 'p',
        text: 'Hiring a remote mobile app developer is now standard for global product teams. Whether you need a Flutter developer, a Mobile & Backend Team Lead, or a contractor for Google Play and App Store releases, success comes from portfolio proof and a clear remote process.',
      },
      { type: 'h', text: 'Remote hiring checklist' },
      {
        type: 'list',
        items: [
          'Store links for shipped Android and iOS apps',
          'A short paid trial or paid discovery milestone',
          'Defined tools: GitHub, Figma, Slack/WhatsApp, Jira or Notion',
          'Overlap hours for demos and decisions',
          'You retain ownership of accounts, keys and source code',
        ],
      },
      { type: 'h', text: 'Red flags' },
      {
        type: 'list',
        items: [
          'No live apps — only screenshots or private repos',
          'Cannot explain store rejection or crash fixes',
          'No written estimate or milestone plan',
          'Unwilling to use your Play and App Store accounts',
        ],
      },
      {
        type: 'p',
        text: 'I work with clients worldwide on hybrid or fully remote engagements: Flutter mobile apps, Node.js and NestJS APIs, Firebase, AI features and store publishing.',
      },
      tip(
        'Looking to hire a remote mobile app developer? Message code.moheeb@gmail.com or WhatsApp with your brief.',
      ),
    ],
  },
  {
    slug: 'fix-play-store-app-store-rejection',
    title: 'App rejected by Google Play or the App Store? How to fix it',
    summary:
      'Login for reviewers, privacy, permissions, payments and target SDK — the rejects teams hit most, with fixes that get the next build approved.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'Fixes',
    image:
      '/blog-covers/photos/fix-play-store-app-store-rejection.jpg',
    body: [
      {
        type: 'p',
        text: 'Store rejection is stressful but usually specific. Read the guideline number, reproduce the reviewer’s steps, fix once, and reply with what changed.',
      },
      { type: 'h', text: 'Common reject reasons' },
      {
        type: 'list',
        items: [
          'No demo login for reviewers (OTP/captcha blocking review)',
          'Missing privacy policy or inaccurate Data safety / privacy labels',
          'No in-app account deletion when users can register',
          'Vague camera/photo/location purpose strings on iOS',
          'Outdated Android target SDK on Google Play',
          'Wrong billing model for digital goods',
        ],
      },
      {
        type: 'p',
        text: 'Put a non-expiring demo account in review notes. Host a real privacy URL. Match Firebase and ad SDKs to your declarations. Upgrade targetSdk when Play requires it, then retest on a recent device.',
      },
      tip(
        'Forward the rejection email plus a TestFlight or Play internal link to code.moheeb@gmail.com — I can outline the fastest fix path.',
      ),
    ],
  },
  {
    slug: 'fix-flutter-app-crash-white-screen',
    title: 'Flutter app crashes or shows a white screen',
    summary:
      'White launch screen, sudden closes after OS updates, release-only crashes — how to find the stack trace and ship a stable hotfix.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/fix-flutter-app-crash-white-screen.jpg',
    body: [
      {
        type: 'p',
        text: 'A white screen usually means Flutter started but your first route threw before paint. Do not guess — pull Crashlytics, Play Vitals or device logs first.',
      },
      { type: 'h', text: 'Fix order that works' },
      {
        type: 'list',
        items: [
          'Reproduce with the same build users have (release, not only debug)',
          'Check MissingPluginException, null checks and Firebase config mismatches',
          'Ensure WidgetsFlutterBinding.ensureInitialized() before plugins',
          'Test --release locally if debug is fine (ProGuard / minify issues)',
          'Show a retry UI instead of a blank canvas when startup APIs fail',
        ],
      },
      {
        type: 'p',
        text: 'After big iOS/Android releases, update plugins and retest camera, photos and notifications on physical devices. Halt a bad Play staged rollout if needed, then ship a hotfix.',
      },
      tip('Share a stack trace or screen recording — I triage Flutter crash and white-screen issues on live apps.'),
    ],
  },
  {
    slug: 'fix-slow-flutter-app-and-battery-drain',
    title: 'Slow Flutter app, jank and battery drain',
    summary:
      'Laggy lists, hot phones and “app is slow” reviews — measure with DevTools, then fix lists, rebuilds, maps and network.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/fix-slow-flutter-app-and-battery-drain.jpg',
    body: [
      {
        type: 'p',
        text: 'Users feel jank as “the app is slow”. Measure the heaviest path (home, chat, map) with Flutter DevTools before rewriting features.',
      },
      { type: 'h', text: 'Highest-impact fixes' },
      {
        type: 'list',
        items: [
          'ListView.builder / GridView.builder with cached, sized images',
          'Narrow rebuilds — avoid setState on the whole tree every keystroke',
          'Move heavy JSON/filter work off the UI isolate (compute)',
          'Throttle GPS and pause sockets when the screen is not visible',
          'Do not block first paint on five sequential API calls',
        ],
      },
      tip('Need a performance pass on a production Flutter app? Email code.moheeb@gmail.com.'),
    ],
  },
  {
    slug: 'fix-push-notifications-not-working',
    title: 'Push notifications not working on Flutter (FCM & APNs)',
    summary:
      'Works on Android but not iPhone, silent after reinstall, or only in foreground — a practical FCM and APNs checklist.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/fix-push-notifications-not-working.jpg',
    body: [
      {
        type: 'p',
        text: 'Push breaks when tokens go stale, bundle IDs drift, or permissions change. Test Firebase Console to the device token before blaming your backend.',
      },
      { type: 'h', text: 'Checklist' },
      {
        type: 'list',
        items: [
          'google-services.json / GoogleService-Info.plist match the installed flavor',
          'Android 13+ notification permission + a high-importance channel',
          'iOS Push capability, APNs key in Firebase, real device testing',
          'Refresh and save FCM token on every login',
          'Handle foreground messages with local notifications in Flutter',
        ],
      },
      tip('Tell me Android/iOS and foreground vs killed state — I repair Flutter push setups.'),
    ],
  },
  {
    slug: 'fix-flutter-build-failures',
    title: 'Flutter build failed: Gradle, Xcode and CocoaPods fixes',
    summary:
      'Gradle version conflicts, pod install errors, signing issues and “works on my machine” CI failures — how to unblock builds today.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/fix-flutter-build-failures.jpg',
    body: [
      {
        type: 'p',
        text: 'Most Flutter build failures are environment mismatches: JDK, Android Gradle Plugin, Xcode or CocoaPods. Read the first error line, not the last warning spam.',
      },
      {
        type: 'list',
        items: [
          'Align Flutter, AGP and Gradle versions with the Flutter docs for your channel',
          'flutter clean && wipe iOS Pods + Podfile.lock when plugins change',
          'Fix bundle ID / signing team before chasing random linker errors',
          'Pin plugin versions when a transitive update breaks CI overnight',
          'Cache Flutter SDK and pub packages in CI to avoid flaky downloads',
        ],
      },
      tip('I set up and repair Flutter CI/CD and local build pipelines for Android and iOS.'),
    ],
  },
  {
    slug: 'fix-api-errors-timeouts-500',
    title: 'API timeouts, 401 and 500 errors in mobile apps',
    summary:
      'When the app blames the phone but the API is the problem — timeouts, auth expiry, CORS myths and how to design client-friendly errors.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Backend',
    image:
      '/blog-covers/photos/fix-api-errors-timeouts-500.jpg',
    body: [
      {
        type: 'p',
        text: 'Mobile apps surface backend pain immediately. A 30-second hang feels like a crash. Return clear JSON errors, expire tokens predictably, and never leave the client spinning.',
      },
      { type: 'h', text: 'Fixes that help users' },
      {
        type: 'list',
        items: [
          'Set sane timeouts and show retry with the real reason (offline vs 500)',
          'Refresh tokens before expiry; map 401 to a clean re-login',
          'Paginate heavy lists; compress responses; avoid huge payloads on 4G',
          'Log request IDs so support can find the failing call',
          'Use health checks and alerts on Node.js / NestJS / Firebase functions',
        ],
      },
      tip('I build and harden REST APIs with Node.js, NestJS and Firebase for Flutter clients.'),
    ],
  },
  {
    slug: 'fix-firebase-auth-issues',
    title: 'Firebase Auth issues: Google, Apple and phone OTP',
    summary:
      'SHA-1 mismatches, revoked Apple Sign in, OTP not arriving — the Firebase Auth problems that block launches and how to fix them.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Backend',
    image:
      '/blog-covers/photos/fix-firebase-auth-issues.jpg',
    body: [
      {
        type: 'p',
        text: 'Auth bugs block every other feature. Most “Google sign-in failed” cases are wrong SHA-1/SHA-256 in Firebase or a mismatched OAuth client for the build flavor.',
      },
      {
        type: 'list',
        items: [
          'Add debug and release SHA keys for every Android flavor',
          'Apple Sign In: Services ID, return URL and capability must match exactly',
          'Phone OTP: enable the region, watch quota, and provide a review bypass number',
          'Keep Auth domain and authorized domains updated for web/admin tools',
          'Handle account-exists-with-different-credential with a clear UI path',
        ],
      },
      tip('Need Firebase Auth wired for Flutter + admin? Message code.moheeb@gmail.com.'),
    ],
  },
  {
    slug: 'backend-nestjs-nodejs-for-flutter',
    title: 'Backend for Flutter: Node.js, NestJS and Firebase',
    summary:
      'When to use Firebase-only vs a NestJS API, how to structure auth, roles and files, and mistakes that slow mobile apps.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'Backend',
    image:
      '/blog-covers/photos/backend-nestjs-nodejs-for-flutter.jpg',
    body: [
      {
        type: 'p',
        text: 'Flutter needs a calm backend. Firebase is excellent for auth, push and rapid MVPs. NestJS or Express shine when you need complex roles, payments webhooks, reports or multi-tenant logic.',
      },
      {
        type: 'list',
        items: [
          'MVP: Firebase Auth + Firestore/RTDB + Cloud Functions',
          'Growth: NestJS REST with PostgreSQL/MongoDB and clear DTOs',
          'Always version APIs (/v1) and document error codes for the mobile team',
          'Put secrets in env/CI — never in the Flutter repo',
          'Add rate limits and validation; never trust the client',
        ],
      },
      {
        type: 'p',
        text: 'I ship Flutter apps with Node.js, NestJS, Express, Dart Frog and Firebase depending on the product — government, marketplace, AI tools and streaming included.',
      },
      tip('Tell me your feature list — I will recommend Firebase-only vs a custom API.'),
    ],
  },
  {
    slug: 'fix-database-indexes-and-slow-queries',
    title: 'Slow app because of the database: indexes and queries',
    summary:
      'Firestore reads exploding, MongoDB scans, Postgres without indexes — backend fixes that make the Flutter app feel fast again.',
    date: '2026-12-17',
    readMinutes: 5,
    tag: 'Backend',
    image:
      '/blog-covers/photos/fix-database-indexes-and-slow-queries.jpg',
    body: [
      {
        type: 'p',
        text: 'If the spinner sits on every screen, profile the API timing. Often the database is scanning collections that should be indexed or the client is downloading too many documents.',
      },
      {
        type: 'list',
        items: [
          'Add indexes for filter + sort pairs you actually use',
          'Paginate; never pull an entire collection to the phone',
          'Cache read-heavy public data with a short TTL',
          'Watch Firestore read counts — they are a product cost and a UX cost',
          'Use explain/analyze on Postgres for the worst endpoints',
        ],
      },
      tip('I tune Firebase, MongoDB and PostgreSQL backends used by Flutter apps.'),
    ],
  },
  {
    slug: 'aso-google-play-app-store-seo',
    title: 'Make your app findable on Google Play and the App Store',
    summary:
      'Title, subtitle, short description, screenshots and ratings — listing tips that improve installs after launch.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'Mobile',
    image:
      '/blog-covers/photos/aso-google-play-app-store-seo.jpg',
    body: [
      {
        type: 'p',
        text: 'Users search the stores for phrases like “budget tracker”, “hashtag generator” or “garage POS”. Your listing must match those queries with honest, clear copy and strong visuals.',
      },
      { type: 'h', text: 'What to optimize' },
      {
        type: 'list',
        items: [
          'Primary keyword in the title without stuffing',
          'Short description (Play) and subtitle (iOS) with the main benefit',
          'First 2–3 screenshots that show the core job, not only branding',
          'Feature graphic / preview video where it helps conversion',
          'Reply to reviews; ratings affect ranking and trust',
          'Localize listing text for your top countries',
        ],
      },
      {
        type: 'p',
        text: 'Ship quality builds too — crashes and ANRs destroy ranking. ASO without stability does not stick.',
      },
      tip('I help clients with store listings, screenshots and release notes alongside Flutter development.'),
    ],
  },
  {
    slug: 'seo-for-app-landing-pages',
    title: 'App landing pages that explain your product clearly',
    summary:
      'How to structure an app website: clear headline, problem–solution sections, store buttons and a simple contact path.',
    date: '2026-12-17',
    readMinutes: 6,
    tag: 'Mobile',
    image:
      '/blog-covers/photos/seo-for-app-landing-pages.jpg',
    body: [
      {
        type: 'p',
        text: 'A good app site answers three questions fast: what it does, who it is for, and how to install or book a call. Keep the page mobile-first — most visitors arrive on a phone.',
      },
      {
        type: 'list',
        items: [
          'One clear headline and a short supporting line',
          'Screenshots or a short demo of the core flow',
          'Play Store and App Store buttons above the fold when the app is live',
          'A simple contact or WhatsApp path for B2B products',
          'Fast load time — heavy carousels hurt conversion',
        ],
      },
      {
        type: 'p',
        text: 'Pair the site with honest store listings and a stable build. A polished page cannot fix crashes or missing features.',
      },
      tip('Building a product landing page while we ship the Flutter app? I can advise on structure and store links.'),
    ],
  },
  {
    slug: 'keyword-research-for-apps-and-saas',
    title: 'Choosing the right words for your store listing',
    summary:
      'Pick title and description phrases from how users search — competitor listings, autocomplete and support chats — not from guesswork.',
    date: '2026-12-17',
    readMinutes: 5,
    tag: 'Mobile',
    image:
      '/blog-covers/photos/keyword-research-for-apps-and-saas.jpg',
    body: [
      {
        type: 'p',
        text: 'Do not invent listing keywords. Collect phrases from store autocomplete, competitor titles and the words your users already type in support chats.',
      },
      {
        type: 'list',
        items: [
          'Category + benefit: “AI hashtag generator”, “garage POS invoice”',
          'Job to be done: “track expenses offline”, “book a ride for women”',
          'Keep one primary phrase in the title; support it in the short description',
          'Avoid stuffing — clarity beats repeating the same word five times',
        ],
      },
      tip('I help clients name store listings when we publish Flutter apps.'),
    ],
  },
  {
    slug: 'ai-features-in-flutter-apps',
    title: 'Adding AI features to a Flutter app without the hype',
    summary:
      'Background removal, image enhancement, AI search and captions — how to scope AI so it ships, stays affordable and passes store review.',
    date: '2026-12-17',
    readMinutes: 7,
    tag: 'AI',
    image:
      '/blog-covers/photos/ai-features-in-flutter-apps.jpg',
    body: [
      {
        type: 'p',
        text: 'AI sells, but vague “add ChatGPT” scopes fail. Pick one user job: remove backgrounds, enhance photos, suggest hashtags, or search creators. I have shipped AI photo tools and search experiences in production Flutter apps.',
      },
      {
        type: 'list',
        items: [
          'Decide on-device vs cloud API (latency, cost, privacy)',
          'Show progress and fallbacks when the model is slow or offline',
          'Cap usage / credits so API bills do not explode',
          'Disclose AI use in store listings where required',
          'Cache results and compress uploads before sending to the API',
        ],
      },
      tip('Planning an AI utility or marketplace feature? Send the user job — I will propose a realistic MVP.'),
    ],
  },
  {
    slug: 'fix-ai-api-cost-and-latency',
    title: 'AI API bills too high or responses too slow?',
    summary:
      'Cut token and image costs, add queues and caching, and keep Flutter UX responsive while models run in the background.',
    date: '2026-12-17',
    readMinutes: 5,
    tag: 'AI',
    image:
      '/blog-covers/photos/fix-ai-api-cost-and-latency.jpg',
    body: [
      {
        type: 'p',
        text: 'The two AI production pains are cost and waiting. Fix both in the backend and the Flutter UX together.',
      },
      {
        type: 'list',
        items: [
          'Resize images before upload; do not send 12MP when 1MP is enough',
          'Cache identical prompts/results for a TTL',
          'Queue long jobs; push a notification when ready',
          'Set per-user rate limits and plan tiers',
          'Log cost per feature so you know what to optimize',
        ],
      },
      tip('I design Flutter + API flows that keep AI features usable and affordable.'),
    ],
  },
  {
    slug: 'ai-content-moderation-and-safety',
    title: 'AI content, moderation and store safety rules',
    summary:
      'User-generated and AI-generated content can trigger store or legal issues — practical guardrails for chat, images and feeds.',
    date: '2026-12-17',
    readMinutes: 5,
    tag: 'AI',
    image:
      '/blog-covers/photos/ai-content-moderation-and-safety.jpg',
    body: [
      {
        type: 'p',
        text: 'If users can upload media or generate text/images, plan moderation early. Stores ask about UGC; silent feeds of abuse kill ratings.',
      },
      {
        type: 'list',
        items: [
          'Report/block flows in chat and social apps',
          'Server-side checks for obvious spam and banned terms',
          'Clear community guidelines linked from the store listing',
          'Age ratings that match real content',
          'Human review queue for edge cases on serious products',
        ],
      },
      tip('Shipping social, streaming or AI UGC? I can help with Flutter UX plus backend hooks for reporting.'),
    ],
  },
  {
    slug: 'before-you-hire-an-app-developer',
    title: 'What to prepare before you hire an app developer',
    summary:
      'A short checklist that saves weeks of back-and-forth and gives you a more accurate quote.',
    date: '2026-12-10',
    readMinutes: 5,
    tag: 'Hiring',
    image:
      '/blog-covers/photos/before-you-hire-an-app-developer.jpg',
    body: [
      {
        type: 'p',
        text: 'Most delays happen before coding. Write who the user is, split must-have vs later, share reference apps, and plan to own Play, App Store and domain accounts yourself.',
      },
      {
        type: 'list',
        items: [
          'Problem and user in two or three sentences',
          'MVP feature list (auth, main screens, payments, admin)',
          'References or rough Figma / sketches',
          'Your own developer accounts for long-term control',
        ],
      },
      tip('Send what you have — a 30-minute call is usually enough to turn an idea into scope.'),
    ],
  },
  {
    slug: 'what-affects-app-cost',
    title: 'What affects the cost and timeline of a mobile app',
    summary:
      'A complete guide to mobile app cost and timeline: why two similar-looking apps get different quotes — screens, auth, payments, chat, maps, AI, admin, Flutter vs native, design polish and maintenance.',
    date: '2026-12-03',
    readMinutes: 10,
    tag: 'Hiring',
    image:
      '/blog-covers/photos/what-affects-app-cost.jpg',
    body: [
      {
        type: 'p',
        text: 'When founders ask “how much does a mobile app cost?”, they often expect one number. In practice, cost and timeline follow product complexity — not a logo or a short pitch deck. Two apps can look similar in a mockup and still differ by months of work because of authentication, payments, realtime features, admin tools, AI, compliance and how polished the store release must be. This guide explains what actually drives Flutter and mobile app pricing so you can brief a developer clearly and compare quotes fairly.',
      },
      {
        type: 'p',
        text: 'I am Muhammad Moheeb — Mobile & Backend Team Lead. I quote and ship Android and iOS products (often with Flutter and Dart, plus Node.js, NestJS or Firebase) for clients worldwide. The ranges below are decision tools, not a fixed price list; a short discovery call turns your must-have list into a realistic estimate.',
      },
      { type: 'h', text: '1. Scope: MVP vs full product' },
      {
        type: 'p',
        text: 'An MVP proves one job for one user. A full product usually adds roles (customer, vendor, admin), edge cases, notifications, analytics and polish. Building everything in version one increases cost and delay. A smart plan ships a thin vertical slice to Google Play and the App Store, then grows from real usage. When you ask for “Uber but also Instagram and a full ERP,” you are buying a portfolio of apps, not one screen set.',
      },
      {
        type: 'list',
        items: [
          'MVP: core flow, basic auth, one or two roles, essential store listing',
          'V1.5: payments, richer profiles, push notifications, crash reporting',
          'V2+: chat or live tracking, AI tools, multi-tenant admin, deep analytics',
        ],
      },
      { type: 'h', text: '2. Screens and user journeys' },
      {
        type: 'p',
        text: 'Every unique screen needs design, state, validation, empty and error states, and often localization. A simple catalog with five screens is cheaper than a marketplace with onboarding, KYC, search filters, order lifecycle, ratings and dispute flows. Count journeys, not just “pages.” Guest browse → sign up → checkout → order tracking is already several flows with backend rules.',
      },
      { type: 'h', text: '3. Authentication and account security' },
      {
        type: 'p',
        text: 'Email/password is baseline. Google Sign-In, Apple Sign In, phone OTP, 2FA and social logins each add platform setup (SHA keys, Services IDs, Firebase Auth, review test numbers). Account linking, password reset and “account exists with different credential” handling take real time. Security mistakes block store approval and user trust — budget for doing Auth correctly once.',
      },
      { type: 'h', text: '4. Payments, subscriptions and compliance' },
      {
        type: 'p',
        text: 'In-app purchases, Stripe or local gateways, refunds, invoices and subscription renewals are high-stakes. Health, finance, kids or government apps may need extra policies, consent screens and audit trails. Compliance does not always mean more UI; it means more careful product and backend work, which shows up in the quote.',
      },
      { type: 'h', text: '5. Realtime, maps, media and AI' },
      {
        type: 'p',
        text: 'Chat, voice/video, live location, large image pipelines and AI features (captions, search, image tools) need APIs, queues, cost controls and solid offline or loading UX. A Flutter UI can look simple while the backend and third-party bills are the expensive part. Always ask who hosts the model, how tokens or minutes are capped, and what happens when the vendor is slow.',
      },
      {
        type: 'list',
        items: [
          'Chat / presence: sockets or Firebase, moderation, push when offline',
          'Maps / tracking: keys, background location rules, battery impact',
          'Media: resize, CDN, storage cost, virus scanning for uploads',
          'AI: latency, caching, fallbacks, store safety for generated content',
        ],
      },
      { type: 'h', text: '6. Backend, admin and integrations' },
      {
        type: 'p',
        text: 'Many “app only” quotes assume Firebase-only. Custom NestJS or Node.js APIs, role-based admin panels, webhooks, CRMs and reporting dashboards are separate products that the mobile app depends on. If operations staff need to approve vendors, refund orders or edit content, plan an admin web app early — it often costs as much as a large mobile module.',
      },
      { type: 'h', text: '7. Design polish vs template UI' },
      {
        type: 'p',
        text: 'Template UI ships faster. Custom brand systems, motion, illustration and accessibility take longer and look better in the store. Neither is wrong: startups validating demand should prefer clarity over decoration; funded brands often invest in design that matches their marketing site. Changing design late is one of the most expensive habits.',
      },
      { type: 'h', text: '8. Platforms: Flutter, native and store release' },
      {
        type: 'p',
        text: 'Flutter (Dart) keeps one codebase for Android and iOS, which usually reduces cost versus two native teams. You still need store accounts, screenshots, privacy labels, target SDK updates and reviewer notes. First submissions often need a small fix — build a few days of margin before a marketing launch. Native-only work is rarely required, but unusual hardware or OS-deep features can change the plan.',
      },
      { type: 'h', text: '9. Timeline drivers people forget' },
      {
        type: 'list',
        items: [
          'Waiting on logos, copy, API keys or legal pages',
          'Unclear ownership of Play Console / App Store Connect',
          'Scope changes mid-sprint without re-prioritising',
          'No staging environment for payments or push testing',
          'Underestimating QA on real devices and OS versions',
        ],
      },
      {
        type: 'p',
        text: 'A calm timeline includes discovery, build, QA, store submission and a short hypercare window after launch. Skipping QA to “save money” usually spends more later on crash fixes and one-star reviews.',
      },
      { type: 'h', text: '10. Maintenance after launch' },
      {
        type: 'p',
        text: 'OS updates, store policy changes, plugin upgrades and crash triage are not optional. A monthly or quarterly maintenance retainer costs less than emergency rebuilds. When you compare quotes, ask what happens after go-live: monitoring, hotfix SLAs and who owns the developer accounts.',
      },
      { type: 'h', text: 'How to get a useful quote' },
      {
        type: 'p',
        text: 'Send who the user is, the main problem, must-have features, nice-to-haves, Android/iOS, and a target month. Mention payments, chat, maps, AI or admin if they matter. Reference apps help more than vague adjectives. With that brief, a Flutter developer or Mobile & Backend Team Lead can separate MVP from later phases and give a range you can plan against.',
      },
      tip(
        'Share your must-have list for a realistic cost and timeline range — email code.moheeb@gmail.com or WhatsApp from the contact section. Hybrid or remote, clients worldwide.',
      ),
    ],
  },
  {
    slug: 'why-flutter-for-your-app',
    title: 'Why Flutter is a good choice for your business app',
    summary:
      'One codebase for Android and iOS, fast UI, and a mature plugin ecosystem — when Flutter fits and when to think twice.',
    date: '2026-11-26',
    readMinutes: 5,
    tag: 'Flutter',
    image:
      '/blog-covers/photos/why-flutter-for-your-app.jpg',
    body: [
      {
        type: 'p',
        text: 'Flutter suits startups and companies that want both stores without two native teams. You get consistent UI, hot reload during build, and strong performance for most business and consumer apps.',
      },
      {
        type: 'list',
        items: [
          'Marketplaces, social, fintech trackers, AI utilities, field tools',
          'Good enough for most camera, maps and payment needs via plugins',
          'Consider native only for extreme platform-specific hardware edge cases',
        ],
      },
      tip('Not sure Flutter fits? Describe the hardest feature — I will say honestly.'),
    ],
  },
  {
    slug: 'publishing-on-google-play-and-app-store',
    title: 'How publishing on Google Play and the App Store works',
    summary:
      'Complete guide to publishing on Google Play and the App Store: developer accounts, store listings, screenshots, privacy, review times, demo logins and a calm launch-week checklist for Flutter apps.',
    date: '2026-11-18',
    readMinutes: 10,
    tag: 'Mobile',
    image:
      '/blog-covers/photos/publishing-on-google-play-and-app-store.jpg',
    body: [
      {
        type: 'p',
        text: 'Publishing a mobile app is not a button you press at the end of coding. Google Play and the Apple App Store each have accounts, listing assets, privacy declarations, content ratings and human or automated review. Teams that treat “upload the AAB/IPA” as a one-hour task often lose a week to missing screenshots, rejected privacy answers or a reviewer who cannot log in. This complete guide walks through how publishing works in practice for Flutter and other Android/iOS apps so launch week stays calm.',
      },
      {
        type: 'p',
        text: 'I am Muhammad Moheeb — Mobile & Backend Team Lead. I ship apps to both stores for clients worldwide and usually include first submission, reviewer replies and a short hypercare window after go-live. Use this as a checklist whether you hire a Flutter developer or run release yourself.',
      },
      { type: 'h', text: '1. Own the developer accounts early' },
      {
        type: 'p',
        text: 'Create Google Play Console and Apple Developer Program membership under the company that will own the product long term. Transferring apps later is possible but painful. Decide who pays the annual Apple fee and who holds 2FA for App Store Connect. For Play, set up a Play Console developer account, accept agreements and verify identity before you need to ship.',
      },
      {
        type: 'list',
        items: [
          'Company legal name and D-U-N-S (Apple organizations) ready',
          'Work email and phone for verification — not a throwaway inbox',
          'At least two trusted people with access in case someone is offline',
          'Banking and tax forms if you sell paid apps or subscriptions',
        ],
      },
      { type: 'h', text: '2. What a store listing must include' },
      {
        type: 'p',
        text: 'Users decide in seconds. Your Play listing needs a title, short and full description, icon, feature graphic, phone (and often tablet) screenshots and a clear category. The App Store wants a name, subtitle, description, keywords field, icon, screenshots for the required device sizes and a privacy policy URL. Write for search and for humans: primary keywords in the title/subtitle where honest, then benefits and proof.',
      },
      {
        type: 'list',
        items: [
          'Screenshots that show the real product — not only a logo splash',
          'Feature graphic (Play) that works at small sizes',
          'Localized listings if you launch in multiple languages',
          'Support URL and marketing URL that actually load',
        ],
      },
      { type: 'h', text: '3. Privacy, data safety and content rating' },
      {
        type: 'p',
        text: 'Both stores ask what data you collect, whether it is linked to identity and whether it is used for tracking. Answer from reality: analytics, crash tools, auth providers and ad SDKs all count. Host a privacy policy page before you submit. Complete content rating questionnaires honestly — wrong answers cause removal later. Kids, health and finance categories need extra care.',
      },
      { type: 'h', text: '4. Builds: AAB, IPA, signing and versions' },
      {
        type: 'p',
        text: 'Google Play expects an Android App Bundle (AAB) with a correct applicationId and versionCode. Apple expects an IPA uploaded via Xcode or Transporter with matching bundle ID, certificates and provisioning. Flutter projects must use release signing, not debug keys. Bump versionName/CFBundleShortVersionString for users and versionCode/CFBundleVersion for the stores every upload.',
      },
      {
        type: 'list',
        items: [
          'Release keystore / Apple distribution cert stored safely (CI secrets)',
          'ProGuard/R8 rules tested so release does not crash only in production',
          'Target SDK and Xcode versions that meet current store requirements',
          'Internal testing track (Play) and TestFlight (Apple) before production',
        ],
      },
      { type: 'h', text: '5. Reviewer access and demo accounts' },
      {
        type: 'p',
        text: 'If the app requires login, provide a demo account in the review notes. Disable forced OTP for that account or document a bypass. Geo-gated or invite-only apps need clear instructions. Missing reviewer access is one of the top rejection reasons on both stores. Record a short walkthrough if the flow is non-obvious.',
      },
      { type: 'h', text: '6. Typical review timelines' },
      {
        type: 'p',
        text: 'Play review is often hours to a couple of days for straightforward apps; policy checks can take longer. App Store review commonly takes 24–48 hours but can stretch during peaks or for complex entitlements (payments, HealthKit, account deletion). First submissions fail more often than updates — plan marketing after approval, not the morning you upload.',
      },
      { type: 'h', text: '7. Common rejection themes' },
      {
        type: 'list',
        items: [
          'Broken links, placeholder privacy policy or incomplete Data Safety form',
          'Payments that bypass store rules where IAP is required',
          'Crashes on launch in release mode',
          'Permission prompts without a clear in-app use case',
          'Missing account deletion for apps that create accounts',
        ],
      },
      {
        type: 'p',
        text: 'When rejected, read the message carefully, fix the cited guideline, reply in Resolution Center / Play policy inbox with what changed, and resubmit. Do not argue without a fix. Keep a changelog so you know what binary you are defending.',
      },
      { type: 'h', text: '8. Launch-week checklist' },
      {
        type: 'list',
        items: [
          'Internal test + TestFlight signed off by you on real devices',
          'Listing copy, screenshots and privacy pages final',
          'Crash reporting (for example Firebase Crashlytics) enabled in release',
          'Support email monitored during review and first 72 hours live',
          'Rollback plan: previous production version still available if needed',
          'Marketing assets ready but scheduled after both stores are live (or staggered on purpose)',
        ],
      },
      { type: 'h', text: '9. Flutter-specific release tips' },
      {
        type: 'p',
        text: 'Use flavors for staging vs production. Verify deep links and notification entitlements on both platforms. Run a release build on a physical iPhone and a recent Android device before upload. Check that obfuscation did not break reflection-heavy plugins. Document the exact Flutter and Xcode versions used for the release so you can reproduce hotfixes.',
      },
      { type: 'h', text: '10. After you are live' },
      {
        type: 'p',
        text: 'Monitor crash-free users, ANRs and review replies. Respond to early store reviews. Plan a maintenance cadence for OS and policy updates. Publishing is the start of product operations, not the finish line.',
      },
      tip(
        'Need help shipping a Flutter app to Google Play and the App Store? Email code.moheeb@gmail.com — I handle listings, builds, reviewer notes and launch week with clients worldwide.',
      ),
    ],
  },
  {
    slug: 'app-maintenance-after-launch',
    title: 'After launch: why your app needs maintenance',
    summary:
      'Complete guide to mobile app maintenance after launch: Crashlytics, Play Vitals, OS and target SDK updates, plugin upgrades, hotfixes, store reviews, retainers and a monthly cadence for Flutter apps.',
    date: '2026-11-10',
    readMinutes: 10,
    tag: 'Fixes',
    image:
      '/blog-covers/photos/app-maintenance-after-launch.jpg',
    body: [
      {
        type: 'p',
        text: 'Launch day is not the finish line. The day after your Flutter app goes live on Google Play and the App Store, real devices, real networks, and real OS versions start stressing code that looked fine in QA. Without a maintenance plan, plugins break on the next Android or iOS release, target SDK deadlines sneak up, crash rates climb, and one-star reviews erase the marketing budget you spent to get installs.',
      },
      {
        type: 'p',
        text: 'I am Muhammad Moheeb — Mobile & Backend Team Lead. I ship Flutter, Dart, NestJS, Node.js and Firebase products for clients worldwide and keep many of them healthy after go-live with retainers, hotfixes and planned upgrade sprints. This guide is the practical maintenance playbook I use — not a generic “update your app sometimes” slogan.',
      },
      { type: 'h', text: '1. What “maintenance” actually covers' },
      {
        type: 'p',
        text: 'Maintenance is not the same as building new features. It is the work that keeps the current product safe, compatible and credible: crash triage, dependency and Flutter SDK upgrades, store policy and target SDK compliance, signing and CI health, small UX fixes from reviews, and coordinated API changes so old app versions do not suddenly fail login or payments.',
      },
      {
        type: 'list',
        items: [
          'Monitoring: Crashlytics, ANRs, Play Vitals, Xcode Organizer',
          'Platform: OS smoke tests, Xcode/AGP bumps, target SDK deadlines',
          'Hygiene: pubspec/plugin upgrades on a calendar, not in panic',
          'Support: hotfix SLA for P0, staged rollouts, rollback binaries',
          'Store: listing refreshes, review replies, Data Safety accuracy',
        ],
      },
      { type: 'h', text: '2. Instrument before you need a fire drill' },
      {
        type: 'p',
        text: 'If Crashlytics (or equivalent) is missing on day one, you will learn about crashes from angry emails. Enable crash and non-fatal logging in release builds, symbolicate Dart and native stacks, and alert when crash-free users drop below a threshold you choose. Pair that with funnel analytics so you know whether a spike is “app broken” or “one screen broken.”',
      },
      {
        type: 'p',
        text: 'Play Console Android Vitals and App Store crash reports catch issues Crashlytics might miss. Check them weekly for the first month after launch, then at least every maintenance cycle. Tag support tickets with app version and build number so you never ask “which release?” twice.',
      },
      { type: 'h', text: '3. A monthly cadence that prevents emergencies' },
      {
        type: 'list',
        items: [
          'Week 1 — Triage Crashlytics top issues and Play Vitals / ANRs',
          'Week 2 — Read Flutter and plugin changelogs; open upgrade PRs on staging',
          'Week 3 — Scan store policy / target SDK notes; refresh screenshots if listing drifted',
          'Week 4 — Ship a small UX or stability release from review feedback',
        ],
      },
      {
        type: 'p',
        text: 'This rhythm costs less than a forced emergency when Google requires a new target SDK or when iOS 18-style changes break a camera or notification plugin. Put the cadence on a shared calendar with who owns Play Console and App Store Connect.',
      },
      { type: 'h', text: '4. Hotfix vs planned release' },
      {
        type: 'p',
        text: 'Define P0 before launch: login broken, payments failing, crash on open for a large cohort. P0 gets a same-day or next-business-day hotfix path — CI ready, signing unlocked, staged rollout on Play, TestFlight then App Store expedite if needed. Cosmetic bugs wait for the planned window. Without that agreement, every review comment becomes an all-hands crisis.',
      },
      {
        type: 'p',
        text: 'Keep the previous production binary available for rollback when you ship risky migrations. Staged rollouts on Google Play and phased release on Apple shrink blast radius when something slips past QA.',
      },
      { type: 'h', text: '5. OS majors and smoke tests' },
      {
        type: 'p',
        text: 'After each major OS release, run a two-day smoke on real devices: login, push notification open, payments or IAP sandbox, and your top three screens. File bugs before users do. That habit alone separates maintenance from firefighting. Do not wait for “someone complained on Twitter.”',
      },
      { type: 'h', text: '6. Dependencies, flavors and CI' },
      {
        type: 'p',
        text: 'Pin a known-good Flutter SDK for production tags. Upgrade plugins on a staging flavor with release builds — debug lies. When a plugin breaks compile, bisect rather than upgrading everything at once. Document JDK, Xcode and CocoaPods versions in CI logs so remote fixes start from facts.',
      },
      {
        type: 'list',
        items: [
          'Never mix production payment or push keys into debug daily drivers',
          'Fail CI on analyze/tests, not only on compile',
          'Rehearse AAB/IPA upload on internal tracks before every production cut',
        ],
      },
      { type: 'h', text: '7. Backend and API compatibility' },
      {
        type: 'p',
        text: 'Mobile maintenance includes the API. Deprecate endpoints with notice, keep old app versions working until force-upgrade is justified, and version NestJS or Firebase contracts. A “quick backend change” that breaks last month’s App Store build is a maintenance failure, not a feature win.',
      },
      { type: 'h', text: '8. Ratings, reviews and small UX' },
      {
        type: 'p',
        text: 'Reply to early reviews with version numbers when you fixed something. Batch clarity fixes — empty states, permission copy, offline messages — into maintenance releases. Prompt for ratings after a successful moment, never on cold start. Ratings velocity is part of post-launch health.',
      },
      { type: 'h', text: '9. Retainer scope that stays clear' },
      {
        type: 'p',
        text: 'A good retainer reserves hours for monitoring, upgrades and agreed small fixes. New modules, redesigns and AI features are separate statements of work. Write response times for P0 versus cosmetic work so holiday weekends do not become ambiguous arguments. Ownership of keys, analytics and store accounts stays with your company — contractors should be able to leave without locking your next release.',
      },
      { type: 'h', text: '10. When to retire old OS versions' },
      {
        type: 'p',
        text: 'Supporting every OS forever is paralysis. Publish a support matrix, warn in-app before dropping a version, and free the team to use modern APIs. Track crash-free users as a KPI next to downloads — growth without stability is rented attention.',
      },
      tip(
        'Need a Flutter maintenance retainer after launch — Crashlytics, store updates and hotfixes? Email code.moheeb@gmail.com. I work with clients worldwide, hybrid or remote.',
      ),
    ],
  },
];

/** Prefer ~1000-word expanded guides when available. */
export const posts: Post[] = postsRaw.map(post => {
  const body = expandedBodies[post.slug];
  if (!body) return post;
  return { ...post, body, readMinutes: 10 };
});
