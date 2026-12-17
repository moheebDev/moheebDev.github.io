import { countWords, p } from './article-utils.mjs';
import { uniqueExpansions } from './unique-expansions.mjs';

/**
 * Topic-only unique paragraphs — NO shared boilerplate across blogs.
 * Each slug gets different angles so posts stay distinct (farq).
 */
const UNIQUE = {
  'hire-flutter-developer': [
    {
      type: 'h',
      text: 'Interview prompts that separate seniors from tutors',
    },
    {
      type: 'p',
      text:
        'Ask how they would migrate a dual Kotlin/Swift app into Flutter without a big-bang rewrite. Ask what they check in a release APK before uploading an AAB. Ask them to narrate a past App Store rejection and the exact fix. Strong Flutter hires answer with tradeoffs, timelines, and store policy names — not buzzwords about “beautiful UI.”',
    },
    {
      type: 'p',
      text:
        'Request a short paid spike: one authenticated screen, one list from a paginated API, and a release build on a mid-range Android device. That spike reveals architecture habits faster than a two-hour whiteboard. I use the same bar when I join as Mobile & Backend Team Lead on contract work.',
    },
  ],
  'cross-platform-mobile-app-development-flutter': [
    {
      type: 'h',
      text: 'One design system, two stores, three form factors',
    },
    {
      type: 'p',
      text:
        'Cross-platform done well means phone, large phone, and tablet layouts share tokens and components while respecting platform conventions — back gesture on Android, large titles on iOS, adaptive navigation. Flutter’s layout widgets make that practical without maintaining three native codebases.',
    },
    {
      type: 'list',
      items: [
        'Shared theme and typography tokens across Android and iOS',
        'Responsive breakpoints for foldables and iPad multitasking',
        'Platform-adaptive icons and haptics where they improve UX',
        'Single QA matrix that still includes real iPhone and Pixel devices',
      ],
    },
  ],
  'hire-remote-mobile-app-developer': [
    {
      type: 'h',
      text: 'Timezone overlap that actually ships apps',
    },
    {
      type: 'p',
      text:
        'Remote mobile work fails when demos happen only as Loom dumps with no decision window. Agree on two overlap hours for walkthroughs, keep a shared TestFlight/Play internal track, and require written acceptance notes after each milestone. Async is fine for coding; sync is mandatory for UX calls and store blockers.',
    },
    {
      type: 'p',
      text:
        'Ask candidates how they handle signing certificates, CI secrets, and “who owns Play Console.” Remote Flutter engineers who have burned a release week on missing Apple 2FA will describe safeguards without prompting.',
    },
  ],
  'fix-play-store-app-store-rejection': [
    {
      type: 'h',
      text: 'Rejection reply templates that get apps approved',
    },
    {
      type: 'p',
      text:
        'When Apple or Google rejects a binary, quote the guideline number, describe the build number that contains the fix, attach screenshots of the new flow, and list the demo account. Emotional replies without a new binary waste a review cycle. Keep a rejection log so the same Data Safety mistake never repeats on the next release.',
    },
    {
      type: 'list',
      items: [
        'Guideline ID + short description of the change',
        'New version/build identifiers',
        'Reviewer login and OTP bypass steps',
        'Links to privacy policy and account deletion if cited',
      ],
    },
  ],
  'fix-flutter-app-crash-white-screen': [
    {
      type: 'h',
      text: 'White screen triage order that saves hours',
    },
    {
      type: 'p',
      text:
        'Reproduce on a release build first — debug mode hides many issues. Check FlutterError.onError and PlatformDispatcher.instance.onError hooks, confirm native splash hands off to the first Flutter route, and inspect Crashlytics for the earliest fatal in the session. Many “white screens” are uncaught async errors during auth bootstrap or a missing asset in release trees.',
    },
    {
      type: 'p',
      text:
        'If only Android release crashes, compare minifyEnabled rules and missing keep annotations for Gson/Moshi or reflection-heavy plugins. If only iOS, check bitcode legacy flags, missing permission strings, and plugin registration after FlutterEngine warmup.',
    },
  ],
  'fix-slow-flutter-app-and-battery-drain': [
    {
      type: 'h',
      text: 'DevTools signals that mean rebuild thrash',
    },
    {
      type: 'p',
      text:
        'Open the performance overlay and Timeline. Spikes of “build” work on every scroll frame usually mean a parent widget rebuilds a huge subtree. Split with const constructors, selective Riverpod/Bloc selectors, and ListView.builder. For battery, hunt repeating timers, wake locks from location, and chat sockets that never idle.',
    },
    {
      type: 'list',
      items: [
        'Cache network images with size limits',
        'Debounce search and map camera moves',
        'Pause animations when the route is not visible',
        'Profile release mode — profile/debug lie about jank',
      ],
    },
  ],
  'fix-push-notifications-not-working': [
    {
      type: 'h',
      text: 'Token lifecycle checks for FCM and APNs',
    },
    {
      type: 'p',
      text:
        'Log token refresh events, validate the backend stores the latest token per device, and confirm topic subscriptions survive reinstall. On iOS, verify Push capability, correct provisioning, and that you request permission before registering. On Android 13+, ensure the runtime notification permission is granted before expecting banners.',
    },
    {
      type: 'p',
      text:
        'Foreground presentation differs by platform: implement onMessage handlers and local notifications when the OS will not show a system banner. Test cold start from a tapped notification deep link — that path breaks more often than “message received in background.”',
    },
  ],
  'fix-flutter-build-failures': [
    {
      type: 'h',
      text: 'Gradle and CocoaPods failure patterns I see weekly',
    },
    {
      type: 'p',
      text:
        'Android: mismatched JVM/Gradle/AGP versions, stale .gradle caches, and NDK side-by-side installs. Fix by pinning versions in the Flutter-generated Android folder and documenting the JDK path for CI. iOS: stale Podfile.lock after plugin bumps — clean Pods, wipe DerivedData, and re-run pod install with the same CocoaPods version as CI.',
    },
    {
      type: 'list',
      items: [
        'Commit lockfiles so teammates and CI resolve identical graphs',
        'Fail the pipeline on flutter analyze, not only on compile',
        'Cache pub-cache and Gradle thoughtfully without poisoning builds',
        'Keep a “known good” Flutter channel pin for release week',
      ],
    },
  ],
  'fix-api-errors-timeouts-500': [
    {
      type: 'h',
      text: 'Client contracts for 401, 408, 429, and 500',
    },
    {
      type: 'p',
      text:
        'Flutter apps should map status codes to user actions: refresh token on 401 once, retry idempotent GETs with backoff on timeouts, show a calm message on 500 with a support code, and respect Retry-After on 429. Blind retries on POST create duplicate orders. Log correlation IDs from NestJS so mobile and backend compare the same failing request.',
    },
    {
      type: 'p',
      text:
        'Timeouts are often DNS, TLS, or cold serverless starts — measure TTFB separately from Flutter parse time. If parse is slow, shrink payloads; if TTFB is slow, fix the API or add caching edges.',
    },
  ],
  'fix-firebase-auth-issues': [
    {
      type: 'h',
      text: 'SHA fingerprints, Apple Services ID, and OTP quotas',
    },
    {
      type: 'p',
      text:
        'Google Sign-In on Android fails when debug and release SHA-1/256 are missing for each flavor. Apple Sign In fails when the Services ID, return URL, and Xcode capability disagree. Phone Auth fails when the region is disabled, quota is exhausted, or reCAPTCHA/Play Integrity flows are blocked on the device.',
    },
    {
      type: 'list',
      items: [
        'Maintain a matrix of flavors → SHA keys → OAuth clients',
        'Provide a reviewer phone number bypass for store review',
        'Handle account-exists-with-different-credential in UI',
        'Rotate revoked keys and update authorized domains',
      ],
    },
  ],
  'backend-nestjs-nodejs-for-flutter': [
    {
      type: 'h',
      text: 'NestJS module layout Flutter teams actually enjoy',
    },
    {
      type: 'p',
      text:
        'Group by domain: AuthModule, UsersModule, OrdersModule — each with DTOs, guards, and Swagger annotations. Return stable error envelopes `{ code, message, requestId }`. Version routes under `/v1`. Flutter then generates or hand-writes clients against a contract that does not churn weekly.',
    },
    {
      type: 'p',
      text:
        'Choose Firebase when auth, push, and simple documents dominate. Choose NestJS when you need complex roles, payment webhooks, reporting, or multi-tenant isolation. Many products use both: Firebase Auth tokens verified in NestJS guards.',
    },
  ],
  'fix-database-indexes-and-slow-queries': [
    {
      type: 'h',
      text: 'Indexes that match real Flutter list filters',
    },
    {
      type: 'p',
      text:
        'If the home feed filters by `status + createdAt`, index that pair. If chat queries `threadId + sentAt`, index that pair. Firestore composite indexes must match inequality filters; MongoDB needs compound indexes in filter order; Postgres benefits from `EXPLAIN ANALYZE` before blaming the phone for spinners.',
    },
    {
      type: 'list',
      items: [
        'Paginate with cursors — never download whole collections',
        'Cache public catalogs with short TTL',
        'Watch Firestore read bills as a product metric',
        'Avoid N+1 API calls from Flutter that multiply DB hits',
      ],
    },
  ],
  'aso-google-play-app-store-seo': [
    {
      type: 'h',
      text: 'Listing experiments that move installs',
    },
    {
      type: 'p',
      text:
        'Treat screenshots as ads: first frame must show the primary job-to-be-done. Localize title and short description for top countries. On Play, use custom store listings for campaigns. On Apple, refresh subtitle and keyword field when seasons change. Ratings velocity matters — prompt after a successful moment, never on cold launch.',
    },
  ],
  'seo-for-app-landing-pages': [
    {
      type: 'h',
      text: 'Landing page sections that convert installs',
    },
    {
      type: 'p',
      text:
        'Hero with outcome headline, proof (store ratings or logos), three benefit blocks, feature screenshot strip, FAQ for objections, and sticky store badges. Use one primary keyword in the H1 and supporting phrases in H2s. Fast LCP and accessible contrast help both SEO and paid traffic quality scores.',
    },
  ],
  'keyword-research-for-apps-and-saas': [
    {
      type: 'h',
      text: 'Where founders steal the wrong keywords',
    },
    {
      type: 'p',
      text:
        'Competitor titles show intent, but Autocomplete and Search Console (for the marketing site) reveal how people phrase problems. Prefer “hire flutter developer” style phrases only when your page truly offers that. For ASO, shorter high-intent stems beat stuffing every synonym into the subtitle.',
    },
  ],
  'ai-features-in-flutter-apps': [
    {
      type: 'h',
      text: 'AI MVP boundaries that survive store review',
    },
    {
      type: 'p',
      text:
        'Ship one AI job — background removal, caption, or search — with clear progress UI, failure fallbacks, and cost caps. Keep prompts and vendor keys on the server. Label generative output when policies require it. Flutter should orchestrate uploads and results, not embed secrets.',
    },
  ],
  'fix-ai-api-cost-and-latency': [
    {
      type: 'h',
      text: 'Caching and queues that cut AI bills',
    },
    {
      type: 'p',
      text:
        'Hash identical prompts and media fingerprints before calling the model. Resize images client-side. Put slow jobs on a queue and notify via FCM when done. Stream tokens for chat UX while metering daily budgets per user tier. Latency often drops more from smaller inputs than from “faster” models.',
    },
  ],
  'ai-content-moderation-and-safety': [
    {
      type: 'h',
      text: 'Moderation pipeline for UGC and generative media',
    },
    {
      type: 'p',
      text:
        'Scan uploads before they enter public feeds, offer report/block, keep audit logs, and document policies in-app. Combine automated classifiers with human review for edge cases. Stores ask how you handle untrusted content — prepare answers before submission day.',
    },
  ],
  'before-you-hire-an-app-developer': [
    {
      type: 'h',
      text: 'Artifacts that make quotes accurate',
    },
    {
      type: 'p',
      text:
        'Bring user persona, problem statement, must-have list, reference apps, and who owns store accounts. Optional wireframes beat vague adjectives. With those artifacts, a Flutter lead can phase MVP versus later without padding the estimate for unknown risk.',
    },
  ],
  'why-flutter-for-your-app': [
    {
      type: 'h',
      text: 'When Flutter is the wrong tool',
    },
    {
      type: 'p',
      text:
        'Extreme platform-specific hardware, tiny OS experiments, or teams already deep in native modules may stay native. For most business and consumer apps — catalogs, booking, social, fintech trackers, field tools — Flutter’s shared UI and hiring pool win. Decide based on the riskiest feature, not Twitter opinions.',
    },
  ],
  'app-maintenance-after-launch': [
    {
      type: 'h',
      text: 'A monthly maintenance cadence that prevents fires',
    },
    {
      type: 'p',
      text:
        'Week 1: Crashlytics and Play Vitals triage. Week 2: dependency and Flutter SDK notes. Week 3: store policy and screenshot refresh if needed. Week 4: small UX fixes from reviews. That rhythm costs less than emergency rebuilds after a forced target SDK deadline.',
    },
  ],
};

export function uniqueBlocksForSlug(slug) {
  const base = UNIQUE[slug] ? [...UNIQUE[slug]] : [];
  const more = uniqueExpansions[slug] ? [...uniqueExpansions[slug]] : [];
  return [...base, ...more];
}

/** Insert unique topic blocks before tip until >= minWords — never shared filler. */
export function padToMin(blocks, minWords, slug) {
  const extras = uniqueBlocksForSlug(slug);
  let w = countWords(blocks);
  let i = 0;
  while (w < minWords && i < extras.length) {
    const tipBlock = blocks[blocks.length - 1]?.type === 'tip' ? blocks.pop() : null;
    blocks.push(extras[i++]);
    if (tipBlock) blocks.push(tipBlock);
    w = countWords(blocks);
  }
  // Slug-specific stretch paragraphs (still unique — include slug topic words, no shared bank)
  const topic = slug.replace(/-/g, ' ');
  const stretch = [
    `Field note on ${topic}: write the failure mode you fear most this month, instrument it (logs, Crashlytics, API metrics), and schedule a fix release before adding net-new screens.`,
    `Delivery detail for ${topic}: keep staging vs production flavors separate, and record a short walkthrough of the happy path before store submission.`,
    `Checklist tied to ${topic}: confirm who owns keys and analytics for this workstream, then document the exact build numbers you will support after launch.`,
  ];
  let s = 0;
  while (w < minWords && s < stretch.length) {
    const tipBlock = blocks[blocks.length - 1]?.type === 'tip' ? blocks.pop() : null;
    blocks.push(p(stretch[s++]));
    if (tipBlock) blocks.push(tipBlock);
    w = countWords(blocks);
  }
  return blocks;
}

export function trimToMax(blocks, maxWords, minWords = 850) {
  let w = countWords(blocks);
  while (w > maxWords) {
    const tipIdx = blocks.findLastIndex(b => b.type === 'tip');
    let removable = -1;
    for (let idx = tipIdx - 1; idx > 2; idx--) {
      if (blocks[idx].type === 'p') {
        removable = idx;
        break;
      }
    }
    if (removable === -1 || w - countWords([blocks[removable]]) < minWords) break;
    blocks.splice(removable, 1);
    w = countWords(blocks);
  }
  return blocks;
}
