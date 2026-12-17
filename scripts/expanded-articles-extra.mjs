import { build } from './article-utils.mjs';
import { padToMin, trimToMax } from './article-pads.mjs';

const MOHEEB =
  'I am Muhammad Moheeb, Mobile & Backend Team Lead — Flutter, Dart, NestJS, Node.js, and Firebase — with Google Play and App Store releases for clients worldwide.';

const exportArticles = {};

function add(slug, cfg, fillers = []) {
  const blocks = build(cfg);
  if (fillers.length) {
    const tipBlock = blocks.pop();
    for (const text of fillers) blocks.push({ type: 'p', text });
    blocks.push(tipBlock);
  }
  padToMin(blocks, 900, slug);
  trimToMax(blocks, 1200, 900);
  exportArticles[slug] = blocks;
}

add('hire-remote-mobile-app-developer', {
  intro: [
    'Hiring a remote mobile app developer is normal for global startups, agencies, and product companies. Whether you need a Flutter engineer, a Mobile & Backend Team Lead, or a contractor to rescue a store submission, the winning formula is the same: verified live apps plus a disciplined remote process. Geography matters less than communication, milestone demos, and who owns your accounts and source code.',
    `${MOHEEB} This guide expands the remote hiring checklist: portfolio verification, trial milestones, tools, security, time zones, contracts, and how to brief your first build so estimates stay honest.`,
  ],
  sections: [
    {
      title: 'Why remote mobile hiring works when process is clear',
      paras: [
        'Remote work failed in the past when teams treated it as “cheaper hours” without product ownership. Modern remote mobile development works when you have overlapping hours for decisions, weekly installable builds, written acceptance criteria, and a single task board everyone trusts.',
        'Flutter especially fits remote delivery because one codebase serves Android and iOS, reducing coordination overhead. You still need someone who understands both stores, push notifications, signing, and reviewer quirks — not only UI tickets.',
      ],
      items: [
        'Shared definitions of done for each milestone',
        'Demo recordings when stakeholders cannot join live calls',
        'Documented API contracts between mobile and backend',
        'Escalation path when blockers exceed twenty-four hours',
      ],
    },
    {
      title: 'Remote hiring checklist before you sign',
      paras: [
        'Start with store links for shipped apps, not screenshots. Confirm the developer can explain one production incident they fixed — rejection, crash, payment bug, or auth outage. Ask which tools they want you to provide: GitHub, Figma, Slack or WhatsApp, Jira or Notion.',
        'Require that you retain Play Console, App Store Connect, Firebase, domains, and the Git repository. Professionals expect this and will help you configure access roles correctly.',
      ],
      items: [
        'Live Google Play and App Store URLs on your phone',
        'Paid discovery or a small paid trial milestone',
        'Overlap hours for weekly demos and decisions',
        'Written estimate with phases, not a single vague number',
        'NDA and IP assignment aligned with your jurisdiction',
      ],
    },
    {
      title: 'Red flags that predict a painful project',
      paras: [
        'No live apps is the largest warning sign. Private repos and mockups do not prove release discipline. Another flag is unwillingness to use your store accounts or to enable crash reporting you control.',
        'Avoid developers who refuse written scope, who cannot explain how they test release builds, or who promise impossible timelines without cutting features. Extreme underbidding often means scope will be dropped silently or billed later as “extras.”',
      ],
      items: [
        'Cannot describe a real store rejection they resolved',
        'Pushes to use their personal developer accounts permanently',
        'No mention of TestFlight, internal testing, or CI builds',
        'Poor written English in proposals if your team operates in English',
      ],
    },
    {
      title: 'Trial milestones that de-risk the engagement',
      paras: [
        'A one to two week paid trial might cover project setup, navigation shell, auth spike, or fixing one painful bug in an existing app. You learn how they communicate, estimate, and ship binaries before committing to a large phase.',
        'Define trial deliverables tightly: repository access, README, build instructions, and a short Loom or live demo. If trial goes well, roll into MVP phases with the same rhythm.',
      ],
    },
    {
      title: 'Communication rhythms that keep velocity',
      paras: [
        'Weekly sprint demos on real devices beat long email threads. Daily async updates in Slack work well when time zones differ. Keep product decisions in writing so scope does not evaporate.',
        'Tag messages with environment details: Android version, iOS version, build number, and user account used. Remote debugging is faster when reproduction steps are copy-paste ready.',
      ],
    },
    {
      title: 'Security, access, and handover',
      paras: [
        'Use least-privilege access: developers need repo and staging keys, not your entire billing profile unless required. Rotate API keys when contractors roll off. Store signing certs in a secrets manager, not email attachments.',
        'Handover should include architecture notes, flavor setup, CI pipeline, and store listing credentials you control. Maintenance is easier when documentation exists before launch crunch.',
      ],
    },
    {
      title: 'Contracts, payments, and scope changes',
      paras: [
        'Milestone payments tied to working builds reduce risk for both sides. Define how new features are estimated mid-project and how bugs found in QA differ from change requests. A simple change log prevents disputes.',
        'Discuss maintenance retainers before launch week. OS updates and store policy shifts arrive whether or not you plan for them.',
      ],
    },
    {
      title: 'Brief template for remote mobile developers',
      paras: [
        'Send two to three sentences on the user and problem, must-have features, reference apps, Android and iOS targets, backend status (none, Firebase, existing API), and desired launch month. Attach designs if you have them.',
        'A thirty minute call should produce a phased plan and rough timeline. If you only have an idea, that is fine — clarity grows in discovery when the developer asks the right questions.',
      ],
    },
  ],
  cta:
    'Looking to hire a remote mobile app developer? Email code.moheeb@gmail.com or WhatsApp with your brief — hybrid or fully remote, worldwide.',
}, [
  'Strong remote partnerships feel like an embedded teammate who respects your accounts and timelines. Invest early in process so Flutter and backend work stays predictable through launch and beyond.',
]);

// fix-play-store-app-store-rejection
add('fix-play-store-app-store-rejection', {
  intro: [
    'An app rejected by Google Play or the Apple App Store feels urgent, but rejections are usually specific and fixable. Read the guideline citation, reproduce the reviewer steps on a release build, fix once, document what changed, and resubmit with clear notes. Panic-driven random changes waste days.',
    `${MOHEEB} I help teams unblock store submissions for Flutter and native apps. This expanded guide covers demo logins, privacy and Data Safety, permissions, payments, target SDK, account deletion, kids and health categories, and how to reply to reviewers professionally.`,
  ],
  sections: [
    {
      title: 'First hour after a rejection email',
      paras: [
        'Copy the exact rejection text into your ticket system. Identify whether the issue is policy, metadata, crashes, or payments. Install the same binary track the reviewer used — production candidate, not an old debug APK on your desk.',
        'Record a screen capture of the path reviewers describe. If you cannot reproduce, ask for clarification through Resolution Center or Play policy inbox politely, while fixing obvious gaps like missing demo credentials.',
      ],
    },
    {
      title: 'Demo logins and reviewer access',
      paras: [
        'If your app requires login, provide a non-expiring demo account in review notes. Disable forced captcha or SMS OTP for that account. Document taps from cold start to core value in five to eight steps.',
        'Geo-gated or invite-only apps need explanation plus a bypass flag for review builds. Missing reviewer access remains one of the top rejection reasons on both stores.',
      ],
      items: [
        'Username and password in App Store Connect notes and Play release notes',
        'Backend flag that marks review accounts as trusted',
        'Short video link if navigation is non-obvious',
      ],
    },
    {
      title: 'Privacy policy, Data Safety, and privacy nutrition labels',
      paras: [
        'Host a real privacy policy URL on your domain — not a Notion page with wrong permissions. Align Firebase Analytics, ads, crash tools, and auth SDKs with what you declare in Play Data Safety and Apple privacy answers.',
        'Inaccurate declarations cause rejections and later removals. Update policies when you add AI features, chat, or new trackers.',
      ],
    },
    {
      title: 'Permissions and purpose strings',
      paras: [
        'iOS purpose strings must explain the in-app benefit, not generic “we need camera.” Android 13+ notification permission requires a user-facing rationale before the system dialog. Location in background needs extra justification and often store scrutiny.',
        'Remove unused permissions from manifests. Leftover entries from old plugins trigger policy questions.',
      ],
    },
    {
      title: 'Payments, subscriptions, and digital goods',
      paras: [
        'Digital content consumed in-app generally must use Google Play Billing and Apple in-app purchase unless a documented exception applies. Stripe for physical goods or services is different from unlocking premium app content.',
        'If reviewers flag billing, map each paid feature to the correct mechanism and show test accounts with sandbox purchases verified.',
      ],
    },
    {
      title: 'Account creation and deletion',
      paras: [
        'Apps that let users register must offer in-app account deletion with a clear path, not only “email support.” Wire deletion to your backend and document retention rules in privacy copy.',
        'Apple and Google enforce this on modern guidelines. Flutter apps need UI, API endpoints, and support macros aligned.',
      ],
    },
    {
      title: 'Android target SDK and technical compliance',
      paras: [
        'Google Play raises targetSdk requirements on a schedule. Older Flutter projects miss deadlines and get blocked at upload time. Upgrade Gradle, plugins, and test release builds on recent Android versions.',
        'Crash on launch in release mode — often ProGuard, signing, or plugin misconfiguration — is an automatic rejection. Reproduce with flutter run --release locally.',
      ],
    },
    {
      title: 'Resubmission notes that get approved faster',
      paras: [
        'Reply point by point: guideline quoted, root cause, code or listing change, how verified. Keep tone factual. Upload a new binary when required; metadata-only fixes can sometimes resolve policy issues.',
        'After approval, add a regression checklist before every future submission so the same mistake does not repeat.',
      ],
    },
  ],
  cta:
    'Forward the rejection email plus a TestFlight or Play internal link to code.moheeb@gmail.com — I outline the fastest fix path for Flutter apps.',
});

add('fix-flutter-app-crash-white-screen', {
  intro: [
    'A Flutter app that shows a white screen or closes instantly after launch terrifies founders because users blame the product immediately. White screens usually mean Flutter started but the first route threw before painting, or a native plugin failed during startup. Do not guess — gather Crashlytics, Play Vitals, or Xcode device logs first.',
    `${MOHEEB} I triage production Flutter crashes worldwide. This guide orders fixes that work: reproduce on the user build, plugin initialization, Firebase config, release-only issues, startup API failures, and hotfix rollout discipline.`,
  ],
  sections: [
    {
      title: 'Reproduce the same build users have',
      paras: [
        'Confirm version code, flavor, and environment. Debug builds hide minification and signing bugs. Download the store binary or use internal track artifacts matching reports.',
        'Note device model and OS version. iOS point releases and OEM Android skins expose plugin edge cases.',
      ],
    },
    {
      title: 'Startup sequence and binding initialization',
      paras: [
        'Ensure WidgetsFlutterBinding.ensureInitialized() runs before async plugin setup. Race conditions during cold start cause null errors and blank screens.',
        'Defer heavy work until after first frame when possible. Show splash or skeleton UI while secure storage, remote config, and session refresh complete.',
      ],
      items: [
        'Centralize startup in one bootstrap function with structured logging',
        'Timeout network calls during launch with user-visible retry',
        'Feature-flag risky experiments off until stable',
      ],
    },
    {
      title: 'Firebase and configuration mismatches',
      paras: [
        'Wrong google-services.json or GoogleService-Info.plist for the installed flavor causes auth and crash reporting to fail silently or throw. SHA keys on Android must include upload key used for Play App Signing.',
        'Compare bundle IDs and application IDs across Firebase, Xcode, and Gradle. One typo breaks entire sessions.',
      ],
    },
    {
      title: 'MissingPluginException and channel errors',
      paras: [
        'Plugins not registered on a platform throw MissingPluginException, often seen as instant death on splash. Happens after incomplete pod install, custom engine embeds, or using unsupported desktop/web plugins on mobile.',
        'Run flutter clean, rebuild iOS pods, and verify ProGuard keep rules for reflection-heavy Android plugins.',
      ],
    },
    {
      title: 'Release-only crashes and obfuscation',
      paras: [
        'Code that works in debug but fails in release points to minification, tree shaking, or lazy initialization. Test flutter build apk --release and ios release on devices.',
        'Symbolicate stack traces with dSYM and mapping files uploaded to Crashlytics for readable frames.',
      ],
    },
    {
      title: 'Null safety, routing, and state bugs',
      paras: [
        'First-route widgets that assume logged-in users without guards crash for logged-out installs. Deep links that pass unexpected parameters need validation.',
        'Add error widgets and guarded navigation so failures surface as retry screens, not infinite white.',
      ],
    },
    {
      title: 'OS updates and dependency drift',
      paras: [
        'After major iOS or Android releases, update Flutter SDK and plugins proactively. Camera, photo picker, and notification APIs change often.',
        'Pin plugin versions in pubspec when a transitive update breaks CI overnight; schedule monthly upgrades.',
      ],
    },
    {
      title: 'Hotfix rollout and communication',
      paras: [
        'Halt a bad staged Play rollout if metrics drop. Ship hotfix via expedited review when users are blocked. Communicate in release notes when fixes land.',
        'Post-incident, add a startup integration test and monitoring alert on crash-free sessions dipping below your threshold.',
      ],
    },
  ],
  cta:
    'Share a stack trace or screen recording at code.moheeb@gmail.com — I triage Flutter crash and white-screen issues on live apps.',
});

add('fix-slow-flutter-app-and-battery-drain', {
  intro: [
    'When users say your Flutter app is slow, they mean jank on scroll, delayed taps, or a phone that gets hot during maps or chat. Performance work starts with measurement on real devices, not assumptions. Flutter DevTools timeline and memory views show whether you are GPU-bound, rebuilding too much, or blocking the UI isolate.',
    `${MOHEEB} I optimize production Flutter apps after bad reviews or rising battery complaints. This guide covers lists, images, rebuild scope, isolates, maps and GPS, sockets, startup waterfalls, and how to verify fixes without rewriting the whole product.`,
  ],
  sections: [
    {
      title: 'Measure before you rewrite features',
      paras: [
        'Profile the heaviest user path: home feed, checkout, map tracking, or chat thread. Record frame times and shader compilation jank on a mid-range Android device, not only a flagship iPhone.',
        'Compare debug versus release. Debug is slower by design. Ship performance targets against release builds users install.',
      ],
    },
    {
      title: 'Lists, grids, and image caching',
      paras: [
        'Use ListView.builder and GridView.builder so off-screen children are not built eagerly. Fixed or aspect-ratio image slots prevent layout thrash when thumbnails load.',
        'Cache network images with size limits matching on-screen pixels. Decode huge originals on the UI thread causes stutter.',
      ],
      items: [
        'Avoid shrinkWrap: true on long lists inside scrollables',
        'Prefer const constructors where widgets are static',
        'Lazy-load pagination instead of rendering hundreds of rows',
      ],
    },
    {
      title: 'Rebuild scope and state management',
      paras: [
        'Calling setState on a root widget for every keystroke rebuilds the entire tree. Narrow listeners with appropriate state management so only affected subtrees refresh.',
        'Split large screens into smaller widgets and memoize expensive subtrees. Profile with rebuild highlights enabled.',
      ],
    },
    {
      title: 'CPU work on the UI isolate',
      paras: [
        'JSON parsing, encryption, image manipulation, and big filtering belong in compute() or background isolates. Blocking the UI thread drops frames.',
        'Debounce search and map camera updates. Burst events from GPS or sockets need throttling.',
      ],
    },
    {
      title: 'Maps, location, and battery drain',
      paras: [
        'High-accuracy GPS always-on destroys battery. Reduce accuracy when precision is not needed, pause updates when screens are off-screen, and stop listeners in dispose().',
        'Map tiles and polylines are expensive. Simplify geometry and limit simultaneous markers.',
      ],
    },
    {
      title: 'Network waterfalls on startup',
      paras: [
        'Serializing five API calls before first paint makes the app feel broken. Parallelize independent requests, cache last-known home data, and show skeleton UI immediately.',
        'Use HTTP keep-alive and reasonable timeouts so flaky networks fail fast with retry instead of hanging.',
      ],
    },
    {
      title: 'Animations and shaders',
      paras: [
        'Clip, opacity stacks, and backdrop filters cost GPU time. Simplify hero animations on low-end hardware when analytics show churn.',
        'Warm up shader compilation where needed for critical transitions, or simplify effects on first launch.',
      ],
    },
    {
      title: 'Verify improvements in production',
      paras: [
        'Track frame metrics, ANRs on Android, and custom traces in Firebase Performance. Compare crash-free sessions and store ratings before and after releases.',
        'Communicate fixes in release notes — users notice when scroll smooths after an update.',
      ],
    },
  ],
  cta: 'Need a performance pass on a production Flutter app? Email code.moheeb@gmail.com.',
});

add('fix-push-notifications-not-working', {
  intro: [
    'Push notifications failing on Flutter apps frustrate teams because symptoms vary: works on Android but not iPhone, silent after reinstall, only foreground, or only for some users. FCM and APNs involve tokens, permissions, capabilities, bundle IDs, and backend payloads — one broken link stops delivery.',
    `${MOHEEB} I repair Flutter push setups for production apps. This expanded checklist walks Android channels, iOS entitlements, Firebase console tests, token lifecycle, background handlers, and NestJS or Firebase Cloud Messaging server payloads.`,
  ],
  sections: [
    {
      title: 'Confirm the device token path first',
      paras: [
        'Log FCM token after login and on refresh. Send a test message from Firebase Console to that exact token before blaming your API.',
        'Tokens change on reinstall, restore, and sometimes OS upgrade. Your backend must upsert tokens per user and device.',
      ],
    },
    {
      title: 'Android 13+ permission and channels',
      paras: [
        'Request POST_NOTIFICATIONS at the right UX moment with rationale. Without permission, delivery silently fails from the user perspective.',
        'Create a high-importance channel matching notification categories. Wrong channel means heads-up notifications never appear.',
      ],
    },
    {
      title: 'iOS capabilities and APNs keys',
      paras: [
        'Enable Push Notifications capability, upload APNs auth key to Firebase, and test on a real device — simulator push is limited.',
        'Bundle ID in Xcode must match Firebase and provisioning profiles. Entitlement mismatches cause token registration failures.',
      ],
    },
    {
      title: 'google-services.json and plist alignment',
      paras: [
        'Each flavor needs matching Firebase apps. Staging bundle with production plist registers tokens in the wrong project.',
        'After changing flavors, uninstall old apps to avoid confusion during QA.',
      ],
    },
    {
      title: 'Foreground, background, and terminated states',
      paras: [
        'FCM does not automatically show banners when app is foreground on iOS. Use flutter_local_notifications or in-app UI for foreground messages.',
        'Background handlers must be top-level functions and registered before runApp. Data-only messages behave differently than notification payloads.',
      ],
      items: [
        'Test killed-state tap actions opening the correct route',
        'Validate payload size limits and nested data JSON',
        'Handle token refresh listeners on both platforms',
      ],
    },
    {
      title: 'Server-side payload and scheduling',
      paras: [
        'NestJS or Cloud Functions sending pushes must use correct collapse keys, priorities, and time-to-live. Silent data pushes for Android need proper flags.',
        'Log message IDs and failures server-side. Retry with backoff for transient APNs errors.',
      ],
    },
    {
      title: 'Enterprise devices and battery savers',
      paras: [
        'OEM battery optimizations on Android delay delivery. Document user steps to allow unrestricted battery for critical apps when appropriate.',
        'MDM profiles can block notifications — separate consumer QA from corporate devices.',
      ],
    },
    {
      title: 'Regression tests before each release',
      paras: [
        'Add a staging menu item to display current token and last received payload. Automate manual QA scripts for both platforms each sprint.',
        'After plugin upgrades, re-run push tests — firebase_messaging major versions change setup steps.',
      ],
    },
  ],
  cta: 'Tell me Android or iOS and foreground versus killed state at code.moheeb@gmail.com — I repair Flutter push setups.',
});

add('fix-flutter-build-failures', {
  intro: [
    'Flutter build failed messages flood Gradle, Xcode, and CocoaPods logs with hundreds of lines. The fix is almost always in the first real error, not the final warning. Mismatched JDK, Android Gradle Plugin, Gradle wrapper, Xcode version, or stale Pods breaks CI while laptops still compile until cache clears.',
    `${MOHEEB} I unblock Flutter Android and iOS builds for teams worldwide. This guide orders fixes: environment alignment, clean rebuilds, signing, plugin pins, CI caching, and reproducible release pipelines.`,
  ],
  sections: [
    {
      title: 'Read the first error line discipline',
      paras: [
        'Scroll until you find the first “FAILURE” or “error:” that references your project, not a transient network flake. Screenshot that block for tickets.',
        'Re-run once if downloads failed; otherwise fix root cause before aggressive clean steps.',
      ],
    },
    {
      title: 'Flutter, JDK, AGP, and Gradle alignment',
      paras: [
        'Match Android Gradle Plugin and Gradle versions to your Flutter channel documentation. JDK 17 is standard for recent Flutter; wrong JDK causes cryptic errors.',
        'Upgrade Flutter SDK deliberately, run flutter doctor, and commit the wrapper versions teammates and CI share.',
      ],
    },
    {
      title: 'iOS Pods and Xcode compatibility',
      paras: [
        'After plugin changes run cd ios && pod install --repo-update as needed. Commit Podfile.lock so CI matches local.',
        'Xcode too new or too old for a plugin breaks Swift compilation. Check plugin changelogs before OS upgrades on Mac runners.',
      ],
      items: [
        'Delete DerivedData when Xcode caches corrupt',
        'Open ios/Runner.xcworkspace, not xcodeproj alone',
        'Verify minimum iOS deployment target across pods',
      ],
    },
    {
      title: 'Signing, bundle IDs, and flavors',
      paras: [
        'Fix applicationId and bundle identifiers before chasing linker errors. Each flavor needs matching signing teams and provisioning profiles.',
        'Store keystore passwords and Apple certs in CI secrets with documented renewal dates.',
      ],
    },
    {
      title: 'Plugin version pinning strategy',
      paras: [
        'Caret ranges can pull breaking transitive updates overnight. Pin critical plugins after stable releases; schedule monthly upgrade windows with full rebuild tests.',
        'Use dependency_overrides sparingly and document why.',
      ],
    },
    {
      title: 'CI/CD reproducibility',
      paras: [
        'Cache Flutter SDK, pub cache, Gradle, and CocoaPods on runners. Pin exact Flutter version in CI config, not “latest stable.”',
        'Run flutter analyze and tests before platform builds to fail fast.',
      ],
    },
    {
      title: 'ProGuard and release-only failures',
      paras: [
        'If release fails or app crashes only after minify, add keep rules for JSON models and reflection plugins. Test release locally before uploading.',
      ],
    },
    {
      title: 'Team playbook after a green build',
      paras: [
        'Document working versions in README: Flutter hash, Xcode, JDK, CocoaPods. Onboarding new developers should be one script, not three days of forum posts.',
      ],
    },
  ],
  cta: 'I set up and repair Flutter CI/CD and local build pipelines for Android and iOS — code.moheeb@gmail.com.',
});

add('fix-api-errors-timeouts-500', {
  intro: [
    'Mobile users experience API timeouts, 401 unauthorized loops, and 500 errors as “the app is broken.” Flutter clients need fast failure, readable messages, and token refresh discipline while NestJS, Node, or Firebase backends need logging, pagination, and health checks. Blaming the phone hides infrastructure debt.',
    `${MOHEEB} I build and harden REST APIs used by Flutter apps globally. This guide connects client timeouts and retry UX with server validation, auth expiry, rate limits, observability, and staging environments that mirror production load.`,
  ],
  sections: [
    {
      title: 'Separate network failure from server failure',
      paras: [
        'Teach the UI to distinguish offline, timeout, 4xx validation, 401 auth, and 5xx server errors. Users retry blindly when messages are generic.',
        'Use Dio or http interceptors for consistent mapping to user-visible copy and support codes.',
      ],
    },
    {
      title: 'Timeouts, retries, and idempotency',
      paras: [
        'Set connect and receive timeouts appropriate for mobile networks — not desktop defaults. Retry GET safely with backoff; never blindly retry POST payments without idempotency keys.',
        'Show spinners only after a short delay to avoid flicker on fast Wi-Fi.',
      ],
      items: [
        'Exponential backoff for transient 502/503',
        'Cancel in-flight calls when users navigate away',
        'Queue critical writes offline when product requires it',
      ],
    },
    {
      title: 'Auth tokens and 401 handling',
      paras: [
        'Refresh tokens before access tokens expire. On 401, attempt refresh once, then route to login with preserved deep link intent.',
        'Clock skew on devices can break JWT validation — log server and client times when debugging.',
      ],
    },
    {
      title: 'Payload size and pagination',
      paras: [
        'Returning ten thousand rows to a phone hurts JSON parse time and RAM. Cursor pagination and field projection keep responses small.',
        'Enable gzip/Brotli on APIs and compress images at rest, not only in transit.',
      ],
    },
    {
      title: 'Structured errors and request IDs',
      paras: [
        'Return JSON { code, message, requestId } instead of HTML stack traces. Mobile clients display message; support searches logs by requestId.',
        'NestJS exception filters and Express middleware can standardize this quickly.',
      ],
    },
    {
      title: 'Server health, alerts, and staging parity',
      paras: [
        'Health endpoints and uptime checks catch database outages before users flood reviews. Alert on error rate and p95 latency spikes.',
        'Staging must use realistic data volume; empty staging hides slow queries until launch day.',
      ],
    },
    {
      title: 'CORS is not your mobile problem',
      paras: [
        'Flutter mobile apps do not use browser CORS. If someone blames CORS for app failures, look at certificates, TLS interception, or wrong base URL in release flavor.',
      ],
    },
    {
      title: 'Load testing before marketing spikes',
      paras: [
        'Simulate concurrent logins and feed loads before campaigns. Autoscale containers or functions with known limits and queues for heavy jobs.',
      ],
    },
  ],
  cta: 'I build and harden REST APIs with Node.js, NestJS, and Firebase for Flutter clients — code.moheeb@gmail.com.',
});

add('fix-firebase-auth-issues', {
  intro: [
    'Firebase Auth problems block every feature downstream. “Google sign-in failed,” Apple login rejected, or phone OTP never arriving usually trace to configuration — SHA fingerprints, OAuth clients, Services IDs, authorized domains, or quotas — not mysterious Flutter bugs.',
    `${MOHEEB} I wire Firebase Auth for Flutter and admin tools worldwide. This expanded guide covers Google and Apple sign-in, phone OTP and reviewer bypass, email link auth, account linking, security rules interplay, and testing matrices across flavors.`,
  ],
  sections: [
    {
      title: 'Android SHA-1 and SHA-256 fingerprints',
      paras: [
        'Add debug, release, and Play App Signing certificates to Firebase console. Missing upload key SHA breaks Google Sign-In on production builds while debug still works.',
        'Run signingReport after keystore changes and document which flavor uses which json file.',
      ],
    },
    {
      title: 'Google Sign-In and OAuth client IDs',
      paras: [
        'Ensure web client ID matches server-side verification if you use one. Mismatched clients yield error 10 on Android or silent failures on iOS.',
      ],
    },
    {
      title: 'Apple Sign In configuration',
      paras: [
        'Enable capability in Xcode, configure Services ID, return URLs, and key in Apple Developer portal. Firebase Apple provider must match bundle ID exactly.',
        'Test Sign in with Apple on real devices; simulator behavior differs.',
      ],
      items: [
        'Handle hide-my-email accounts in profile UX',
        'Link Apple credential with existing email users cleanly',
        'Provide fallback login before Apple mandatory flows',
      ],
    },
    {
      title: 'Phone OTP and regional quotas',
      paras: [
        'Enable countries you serve, monitor Firebase SMS quotas, and implement exponential backoff against abuse. Provide a reviewer test number that bypasses OTP in staging builds.',
        'Invisible reCAPTCHA and SafetyNet/Play Integrity affect success rates on Android.',
      ],
    },
    {
      title: 'Account linking and edge cases',
      paras: [
        'Handle account-exists-with-different-credential with clear UI: link providers or choose primary email. Support password reset and email verification when enabled.',
      ],
    },
    {
      title: 'Authorized domains and Auth emulator',
      paras: [
        'Update authorized domains when adding admin web apps or dynamic links. Use Firebase Auth emulator in local dev to avoid polluting production users.',
      ],
    },
    {
      title: 'Security rules and custom claims',
      paras: [
        'Auth alone does not secure data — Firestore and Storage rules must match roles. Set custom claims via Cloud Functions for admin flags instead of client-side trusts.',
      ],
    },
    {
      title: 'Logging and support playbooks',
      paras: [
        'Log auth error codes client-side with privacy care. Support macros help users reset stuck sessions without exposing tokens in screenshots.',
      ],
    },
  ],
  cta: 'Need Firebase Auth wired for Flutter plus admin? Message code.moheeb@gmail.com.',
});

add('backend-nestjs-nodejs-for-flutter', {
  intro: [
    'Flutter needs a predictable backend. Firebase alone is excellent for auth, push, rapid MVPs, and simple data models. NestJS or Express with PostgreSQL or MongoDB fits complex roles, payments webhooks, reporting, integrations, and multi-tenant SaaS. The wrong choice is not Firebase or custom — it is mismatching product complexity to architecture.',
    `${MOHEEB} I ship Flutter apps with Firebase, NestJS, Node.js, Express, and Dart Frog depending on the product. This guide compares paths, API versioning, DTO validation, file storage, secrets, and mistakes that make mobile apps feel slow or fragile.`,
  ],
  sections: [
    {
      title: 'Firebase-first MVPs',
      paras: [
        'Use Firebase Auth, Firestore or RTDB, Cloud Storage, Functions, and FCM when speed matters and data relationships are manageable. Security rules are your schema enforcement layer.',
        'Watch read costs and query patterns early — Firestore rewards denormalization and punishes chatty clients.',
      ],
    },
    {
      title: 'When to introduce NestJS or Express',
      paras: [
        'Move to custom APIs when you need intricate transactions, BI exports, third-party ERP hooks, fine-grained RBAC, or heavy server logic you do not want on the device.',
        'NestJS modules, guards, and Swagger help teams scale API surface area with tests.',
      ],
      items: [
        'PostgreSQL for relational invariants and reporting',
        'MongoDB for flexible catalogs with indexed queries',
        'Queues for email, AI jobs, and webhooks',
      ],
    },
    {
      title: 'API design mobile developers love',
      paras: [
        'Version prefix /v1, stable error codes, ISO8601 timestamps in UTC, and pagination cursors. Document breaking changes months before removal.',
        'Never trust client-sent prices or role flags — validate on server against database truth.',
      ],
    },
    {
      title: 'Auth between Flutter and your API',
      paras: [
        'Verify Firebase ID tokens on NestJS guards or issue your own JWT pair with refresh rotation. Mobile needs short access tokens and secure storage.',
      ],
    },
    {
      title: 'Files, images, and CDN',
      paras: [
        'Accept uploads via signed URLs, virus scan when user-generated, serve resized CDN URLs to Flutter image widgets. Mobile bandwidth is precious.',
      ],
    },
    {
      title: 'Secrets, env, and CI',
      paras: [
        'Keep API keys server-side. Flutter flavors point to staging versus production hosts. Rotate secrets without shipping a store update when possible.',
      ],
    },
    {
      title: 'Observability and rate limits',
      paras: [
        'Structured logs, metrics, and rate limiting protect APIs from abuse and your AI bill from spikes. Return 429 with retry-after headers.',
      ],
    },
    {
      title: 'Choosing your stack in discovery',
      paras: [
        'Share feature list, roles, compliance needs, and expected scale. A good lead recommends Firebase-only, hybrid, or full custom with honest tradeoffs instead of defaulting to hype.',
      ],
    },
  ],
  cta: 'Tell me your feature list at code.moheeb@gmail.com — I will recommend Firebase-only versus a custom NestJS API.',
});

add('fix-database-indexes-and-slow-queries', {
  intro: [
    'When every Flutter screen shows spinners, engineers often optimize widgets while the API waits on database scans. Firestore read explosions, MongoDB collection scans, and Postgres queries without indexes feel identical to users — slow. Profile server timings first.',
    `${MOHEEB} I tune Firebase, MongoDB, and PostgreSQL backends behind Flutter apps. This guide covers indexes, pagination, caching, Firestore cost, explain analyze, N+1 queries, and contracts that stop mobile clients from downloading the world.`,
  ],
  sections: [
    {
      title: 'Prove where time is spent',
      paras: [
        'Add server timing logs per endpoint. If database queries dominate, UI tweaks will not help. APM tools show N+1 ORM patterns common in NestJS apps.',
      ],
    },
    {
      title: 'Firestore indexes and query shape',
      paras: [
        'Compound indexes match filter plus orderBy pairs you actually use. Missing indexes throw failed precondition errors in development — create them before launch.',
        'Denormalize display fields to avoid chained reads per list item.',
      ],
    },
    {
      title: 'Pagination and document size',
      paras: [
        'Never sync entire collections to phones. Use limits, cursors, and pull-to-refresh for more. Large documents increase latency and bill.',
      ],
    },
    {
      title: 'Postgres and MongoDB indexes',
      paras: [
        'Run EXPLAIN ANALYZE on worst endpoints. Add btree indexes for filters and sorts; partial indexes when queries always include status = active.',
        'Mongo requires explain on aggregation pipelines used in production.',
      ],
      items: [
        'Remove unused indexes that slow writes',
        'Vacuum and analyze schedules on Postgres',
        'Monitor slow query logs weekly',
      ],
    },
    {
      title: 'Caching read-heavy public data',
      paras: [
        'Short TTL Redis or CDN caching for catalogs reduces database hits. Invalidate on admin updates.',
      ],
    },
    {
      title: 'Mobile-friendly API contracts',
      paras: [
        'Return only fields the UI needs. Batch endpoints replace six serial calls on home screen load.',
      ],
    },
    {
      title: 'Firestore billing as a product metric',
      paras: [
        'Track read/write counts per daily active user. Spikes mean a client loop or missing cache — fix before the invoice surprises finance.',
      ],
    },
    {
      title: 'Regression after fixes',
      paras: [
        'Add load tests asserting p95 latency budgets. Document indexes in migrations so new developers do not drop them accidentally.',
      ],
    },
  ],
  cta: 'I tune Firebase, MongoDB, and PostgreSQL backends used by Flutter apps — code.moheeb@gmail.com.',
});

add('aso-google-play-app-store-seo', {
  intro: [
    'App Store Optimization (ASO) helps users find your app when they search Google Play and the Apple App Store for jobs like budget tracking, invoicing, ride booking, or AI photo tools. Listings compete on relevance, conversion, ratings, and technical quality. ASO without stable builds fails when crashes destroy trust.',
    `${MOHEEB} I help clients craft store listings, screenshots, and release notes alongside Flutter development. This expanded ASO guide covers titles, subtitles, descriptions, visuals, localization, ratings, and how product quality reinforces ranking.`,
  ],
  sections: [
    {
      title: 'How store search differs from web SEO',
      paras: [
        'Stores weight title, subtitle or short description, keyword fields on iOS, and user engagement signals. Backlinks do not matter; installs, retention, and ratings do.',
        'Keyword stuffing hurts conversion. Clear benefit language beats repeating the same phrase.',
      ],
    },
    {
      title: 'Title, subtitle, and short description',
      paras: [
        'Place one honest primary keyword in the title when natural: what the app is plus who it serves. Use subtitle and Play short description for the main outcome in plain language.',
        'Update listings when positioning changes — do not leave MVP copy on a mature product.',
      ],
      items: [
        'Readable on small screens — avoid ALL CAPS gimmicks',
        'Match in-app experience — misleading copy increases churn and refunds',
        'A/B test icons and screenshots where stores allow experiments',
      ],
    },
    {
      title: 'Screenshots and preview media',
      paras: [
        'First two screenshots must show core value, not logo splashes. Add short captions for skimmers. Feature graphic on Play should work at thumbnail size.',
        'Optional preview video helps complex products; keep it under thirty seconds and mobile-first.',
      ],
    },
    {
      title: 'Long description structure',
      paras: [
        'Lead with benefits, then feature bullets, then trust signals — support email, privacy link, compatibility. Use line breaks for scannability on Play.',
      ],
    },
    {
      title: 'Localization for top countries',
      paras: [
        'Translate listing text for markets you market in. Automated translation without review sounds wrong and reduces conversion.',
      ],
    },
    {
      title: 'Ratings, reviews, and replies',
      paras: [
        'Ask satisfied users in-app at the right moment, not at first launch. Reply professionally to negative reviews with fixes shipped or support contact.',
        'Crash-free sessions and ANRs affect Play quality metrics tied to discovery.',
      ],
    },
    {
      title: 'Connect ASO with product analytics',
      paras: [
        'Track install sources, funnel from store page to signup, and correlate listing experiments with retention week one.',
      ],
    },
    {
      title: 'Launch and update cadence',
      paras: [
        'Ship meaningful updates regularly. Release notes with user-facing fixes signal active maintenance to algorithms and humans.',
      ],
    },
  ],
  cta: 'I help with store listings, screenshots, and release notes alongside Flutter development — code.moheeb@gmail.com.',
});

add('seo-for-app-landing-pages', {
  intro: [
    'An app landing page should answer in seconds what the product does, who it helps, and how to install or contact you. Most visitors arrive on phones from ads, social links, or search. A slow, vague site wastes install intent even when the Flutter app is excellent.',
    `${MOHEEB} I advise on landing structure while shipping Flutter apps worldwide. This guide covers messaging hierarchy, mobile layout, store buttons, performance, trust signals, analytics, and aligning web copy with Play and App Store listings.`,
  ],
  sections: [
    {
      title: 'Headline and above-the-fold clarity',
      paras: [
        'One headline states the job to be done. A subhead explains how you differ. Avoid jargon stacks that sound impressive but mean nothing to buyers.',
      ],
    },
    {
      title: 'Problem, solution, and proof sections',
      paras: [
        'Walk through user pain, your approach, and evidence — screenshots, testimonials, metrics, or certifications. B2B apps need clearer ROI than consumer utilities.',
      ],
      items: [
        'Real app screenshots, not generic stock art',
        'Short demo video or GIF of core flow',
        'FAQ addressing pricing, privacy, and support',
      ],
    },
    {
      title: 'Store buttons and deep links',
      paras: [
        'Show Google Play and App Store badges when apps are live. Link universal links or app links so mobile web hands off smoothly. If pre-launch, collect emails with honest timeline.',
      ],
    },
    {
      title: 'Contact paths for B2B and services',
      paras: [
        'WhatsApp, email, or Calendly above the fold for products that need demos. Response time expectations build trust.',
      ],
    },
    {
      title: 'Performance and Core Web Vitals',
      paras: [
        'Heavy carousels and unoptimized images hurt conversion on 4G. Static generation or edge caching keeps pages fast worldwide.',
      ],
    },
    {
      title: 'Basic technical SEO without gimmicks',
      paras: [
        'Semantic HTML, meta title and description, Open Graph images for shares, structured data where appropriate. One canonical URL. Sitemap for marketing pages.',
      ],
    },
    {
      title: 'Privacy, terms, and store alignment',
      paras: [
        'Link privacy policy and terms matching store declarations. Mismatch triggers user distrust and policy risk.',
      ],
    },
    {
      title: 'Measure and iterate',
      paras: [
        'Track scroll depth, CTA clicks, and install attribution. Update copy when analytics show drop-off at specific sections.',
      ],
    },
  ],
  cta: 'Building a product landing page while we ship the Flutter app? Email code.moheeb@gmail.com for structure and store link strategy.',
});

add('keyword-research-for-apps-and-saas', {
  intro: [
    'Keyword research for apps and SaaS products should start from how real users search — store autocomplete, competitor listings, support tickets, and sales calls — not from brainstorming jargon in a boardroom. The right phrases shape titles, subtitles, landing pages, and ad campaigns.',
    `${MOHEEB} I help clients name features and store listings when publishing Flutter apps globally. This guide explains harvesting keywords, prioritizing intent, mapping phrases to listings, avoiding stuffing, and measuring results after launch.`,
  ],
  sections: [
    {
      title: 'Sources that beat guesswork',
      paras: [
        'Type partial phrases into Play and App Store search boxes and note suggestions. Read competitor titles and top review language users repeat.',
        'Mine support chats for words customers use, not your internal codenames.',
      ],
    },
    {
      title: 'Category plus benefit framing',
      paras: [
        'Patterns like “AI hashtag generator,” “offline expense tracker,” or “garage POS invoice” pair what it is with outcome. SaaS web copy can target longer long-tail queries.',
      ],
      items: [
        'Job to be done: book rides safely, scan receipts, track fuel',
        'Audience modifiers: small business, freelancer, field team',
        'Avoid trademarks you do not own in titles',
      ],
    },
    {
      title: 'Prioritize intent and difficulty',
      paras: [
        'High intent keywords convert even if volume is modest. Ultra-generic words waste title space. Score relevance to your actual MVP features.',
      ],
    },
    {
      title: 'Map keywords to store fields',
      paras: [
        'Primary phrase near title start when honest. Secondary phrases in short description and early lines of long description. iOS keyword field sans spaces between commas still matters for many categories.',
      ],
    },
    {
      title: 'Landing page and paid ads alignment',
      paras: [
        'Use the same language across web hero, store listing, and ad creative to improve Quality Score and user comprehension.',
      ],
    },
    {
      title: 'Localization research',
      paras: [
        'Direct translation often misses local search habits. Research per locale or hire native review for top markets.',
      ],
    },
    {
      title: 'Avoid stuffing and policy risk',
      paras: [
        'Repeating the same keyword five times hurts readability and can violate store guidelines. Write for humans first.',
      ],
    },
    {
      title: 'Review performance quarterly',
      paras: [
        'Store analytics show impressions and conversion. Adjust screenshots and copy when impressions rise but installs lag.',
      ],
    },
  ],
  cta: 'I help clients choose listing keywords when we publish Flutter apps — code.moheeb@gmail.com.',
});

add('ai-features-in-flutter-apps', {
  intro: [
    `Adding AI features to Flutter apps excites stakeholders but vague "integrate ChatGPT" scopes fail in production. Pick one user job — remove backgrounds, enhance photos, suggest captions, search creators — and design latency, cost, privacy, and store disclosures up front.`,
    `${MOHEEB} I have shipped AI photo tools and search experiences in production Flutter apps. This guide scopes on-device versus cloud models, UX during slow inference, credits, caching, safety, and passing store review for AI claims.`,
  ],
  sections: [
    {
      title: 'Choose a single job for version one',
      paras: [
        'Narrow MVP to one measurable outcome. Success metrics might be time saved per edit or search click-through. Multiple models multiply failure modes.',
      ],
    },
    {
      title: 'On-device versus cloud APIs',
      paras: [
        'On-device suits privacy-sensitive or offline needs with smaller models. Cloud APIs offer quality at latency and cost cost. Hybrid routes heavy work server-side with progress UI.',
      ],
      items: [
        'Resize and compress media before upload',
        'Show queue position for long jobs',
        'Graceful degradation when vendor is down',
      ],
    },
    {
      title: 'Flutter UX during inference',
      paras: [
        'Never block navigation with modal spinners forever. Use cancellable jobs, background processing, and notifications when complete.',
      ],
    },
    {
      title: 'Cost controls and credits',
      paras: [
        'Per-user daily caps, plan tiers, and server-side enforcement prevent surprise API bills from loops or abuse.',
      ],
    },
    {
      title: 'Store listings and disclosures',
      paras: [
        'Describe AI features honestly. Some categories require clarity about generated content and data sent to third parties.',
      ],
    },
    {
      title: 'Caching and idempotency',
      paras: [
        'Hash inputs to reuse prior outputs for identical requests. Saves money and speeds repeat actions.',
      ],
    },
    {
      title: 'Testing and evaluation',
      paras: [
        'Curate golden test images and prompts. Track qualitative failures and regression when models update.',
      ],
    },
    {
      title: 'Backend responsibilities',
      paras: [
        'NestJS or Functions should broker API keys, log costs, moderate outputs, and never expose provider keys in the Flutter binary.',
      ],
    },
  ],
  cta: 'Planning an AI utility or marketplace feature? Email code.moheeb@gmail.com with the user job — I will propose a realistic MVP.',
});

add('fix-ai-api-cost-and-latency', {
  intro: [
    'AI API bills spike when apps send full-resolution images every tap or repeat identical prompts. Latency frustrates users when Flutter awaits synchronous responses on the UI thread. Fix cost and speed together in backend routing and mobile UX.',
    `${MOHEEB} I design Flutter plus API flows that keep AI affordable. This guide covers image pipelines, token limits, queues, caching, model selection, batching, observability, and product tiers that align revenue with inference spend.`,
  ],
  sections: [
    {
      title: 'Measure cost per feature',
      paras: [
        'Log dollars or tokens per endpoint and per daily active user. Without metrics you optimize guesses.',
      ],
    },
    {
      title: 'Image and audio preprocessing',
      paras: [
        'Downscale to task-appropriate resolution. Strip EXIF when privacy requires. Use WebP or JPEG wisely.',
      ],
    },
    {
      title: 'Prompt and model selection',
      paras: [
        'Smaller models for drafts, larger for final renders. System prompts should be concise. Remove redundant context history.',
      ],
      items: [
        'Max output tokens per request',
        'Stop sequences to prevent rambling completions',
        'Structured JSON outputs to reduce parse retries',
      ],
    },
    {
      title: 'Caching and deduplication',
      paras: [
        'TTL caches for popular prompts and stock operations. CDN for static generated assets users revisit.',
      ],
    },
    {
      title: 'Queues and async completion',
      paras: [
        'Return job IDs immediately; push notification or polling when inference finishes. Flutter stays responsive.',
      ],
    },
    {
      title: 'Rate limits and plan tiers',
      paras: [
        'Free tier with tight caps, paid for heavy users. Server enforces limits — never rely on client checks alone.',
      ],
    },
    {
      title: 'Latency budgets in UX',
      paras: [
        'Show partial results or skeleton previews under two seconds even if final quality takes longer behind the scenes.',
      ],
    },
    {
      title: 'Vendor failover',
      paras: [
        'Secondary provider or cached fallback message when primary AI vendor errors spike — avoids blank screens.',
      ],
    },
  ],
  cta: 'I design Flutter and API flows that keep AI features usable and affordable — code.moheeb@gmail.com.',
});

add('ai-content-moderation-and-safety', {
  intro: [
    'AI-generated and user-generated content can trigger store removals, legal exposure, and toxic communities if moderation is an afterthought. Plan reporting, blocking, server checks, and human review before marketing chat, feeds, or generative tools.',
    `${MOHEEB} I help social, streaming, and AI utility apps ship safer Flutter UX with backend hooks. This guide covers UGC policies, automated filters, human queues, age ratings, transparency, and responding to abuse at scale.`,
  ],
  sections: [
    {
      title: 'Store expectations for UGC and AI',
      paras: [
        'Apple and Google ask how you handle objectionable content. In-app reporting and enforcement paths must work, not only FAQ promises.',
      ],
    },
    {
      title: 'Report, block, and mute flows',
      paras: [
        'Make safety controls obvious in chat and profiles. Backend should stop push notifications from blocked users immediately.',
      ],
      items: [
        'Screenshot-friendly report reasons',
        'Admin dashboard for escalations',
        'Audit log for moderation actions',
      ],
    },
    {
      title: 'Automated filters and classifiers',
      paras: [
        'Combine keyword lists with ML classifiers for images and text. Tune thresholds to reduce false positives that anger legitimate users.',
      ],
    },
    {
      title: 'AI output policies',
      paras: [
        'Disallow illegal or explicit generation per product rules. Pre-filter prompts and post-filter outputs server-side.',
      ],
    },
    {
      title: 'Age ratings and kids products',
      paras: [
        'Match content rating questionnaires honestly. Kids apps need stricter data and chat rules.',
      ],
    },
    {
      title: 'Community guidelines and legal pages',
      paras: [
        'Link guidelines from settings and store listings. Describe how reports are handled and timing expectations.',
      ],
    },
    {
      title: 'Human review queues',
      paras: [
        'Edge cases escalate to moderators with SLA targets. Tools should surface context, not raw IDs only.',
      ],
    },
    {
      title: 'Crisis response playbooks',
      paras: [
        'Prepare macros for CSAM, threats, and viral abuse scenarios including law enforcement policies where applicable.',
      ],
    },
  ],
  cta: 'Shipping social, streaming, or AI UGC? Email code.moheeb@gmail.com for Flutter UX plus backend reporting hooks.',
});

add('before-you-hire-an-app-developer', {
  intro: [
    'Most delays on mobile projects happen before coding starts. Founders without a brief chase quotes for different imaginary products. A short preparation packet saves weeks of back-and-forth and produces accurate estimates from Flutter and backend developers.',
    `${MOHEEB} This expanded checklist helps startups, agencies, and enterprises worldwide prepare to hire an app developer: users, MVP scope, references, accounts, compliance, and how to run discovery calls that end with phased plans.`,
  ],
  sections: [
    {
      title: 'Define the user and problem crisply',
      paras: [
        'Two or three sentences on who struggles, with what job, and why now. Avoid solution-first walls of features without context.',
      ],
    },
    {
      title: 'Must-have versus later features',
      paras: [
        'List MVP must-haves separately from phase two wishes. Auth, onboarding, core flow, notifications, payments, and admin are common buckets.',
      ],
      items: [
        'One primary user role for MVP when possible',
        'Explicit out-of-scope list prevents scope creep',
        'Success metric: signups, orders, or retention target',
      ],
    },
    {
      title: 'Reference apps and rough designs',
      paras: [
        'Point to competitors users already understand. Sketches or Figma wireframes beat vague “modern UI.”',
      ],
    },
    {
      title: 'Own developer accounts early',
      paras: [
        'Create Play Console and Apple Developer accounts under your company. You stay in control when contractors change.',
      ],
    },
    {
      title: 'Backend and content readiness',
      paras: [
        'Note if APIs exist, if Firebase is preferred, or if content is ready. Waiting on legal copy blocks store submission.',
      ],
    },
    {
      title: 'Budget and timeline realism',
      paras: [
        'Share target month and budget range honestly so developers propose feasible phasing instead of yes-ing impossible scope.',
      ],
    },
    {
      title: 'Compliance and data sensitivity',
      paras: [
        'Flag health, finance, kids, or government requirements up front. They affect architecture and timeline.',
      ],
    },
    {
      title: 'How to run the first call',
      paras: [
        'Send the brief beforehand. Expect clarifying questions and a rough milestone outline afterward — not instant fixed price for undefined scope.',
      ],
    },
  ],
  cta: 'Send what you have — a 30-minute call is usually enough to turn an idea into scope at code.moheeb@gmail.com.',
});

add('why-flutter-for-your-app', {
  intro: [
    'Why choose Flutter for your business app? Because one high-quality codebase reaches Android and iOS with strong UI performance, mature plugins for mainstream features, and faster iteration via hot reload during development.',
    `${MOHEEB} I recommend Flutter for many startups and companies worldwide — and honestly decline when native-only hardware edges dominate. This guide explains business fit, ecosystem maturity, risks, comparisons to Kotlin and Swift, and questions to ask before committing.`,
  ],
  sections: [
    {
      title: 'Business outcomes Flutter enables',
      paras: [
        'Simultaneous store presence, unified branding, and lower maintenance than dual native teams. Investors see faster learning cycles on both platforms.',
      ],
    },
    {
      title: 'Proven product categories',
      paras: [
        'Marketplaces, logistics, social feeds, fintech dashboards, AI utilities, government field tools, and internal B2B apps commonly ship on Flutter successfully.',
      ],
      items: [
        'Custom UI-heavy consumer apps',
        'API-driven business workflows',
        'Products using maps, camera, and payments plugins',
      ],
    },
    {
      title: 'Performance realities',
      paras: [
        'Flutter renders smoothly when built well. Poor lists or huge images jank on any framework. DevTools keeps teams honest.',
      ],
    },
    {
      title: 'Plugin ecosystem and gaps',
      paras: [
        'Mainstream needs are covered. Bleeding-edge OS APIs may need platform channels or waiting a quarter for plugin updates.',
      ],
    },
    {
      title: 'Team skills and hiring',
      paras: [
        'Dart is approachable for mobile and web developers. One senior Flutter lead can coordinate releases more simply than two native leads.',
      ],
    },
    {
      title: 'Backend pairing',
      paras: [
        'Flutter works with Firebase, NestJS, GraphQL, and legacy REST. Architecture choice stays independent of UI framework.',
      ],
    },
    {
      title: 'When to think twice',
      paras: [
        'If your entire differentiation is unreleased OS-specific hardware on day one, evaluate native modules carefully with a technical spike.',
      ],
    },
    {
      title: 'Decision workshop questions',
      paras: [
        'Describe hardest feature, compliance needs, timeline, and in-house skills. A credible consultant answers with tradeoffs, not slogans.',
      ],
    },
  ],
  cta: 'Not sure Flutter fits? Describe the hardest feature at code.moheeb@gmail.com — I will answer honestly.',
});

add('app-maintenance-after-launch', {
  intro: [
    'Launch day is not the finish line. Mobile apps decay without maintenance: OS updates break plugins, stores raise target SDK requirements, dependencies drift, and real users find crashes you never saw in QA.',
    `${MOHEEB} I offer maintenance retainers after Flutter releases worldwide. This guide explains crash monitoring, OS upgrades, policy changes, dependency hygiene, small UX improvements from reviews, and budgeting so emergencies are rare.`,
  ],
  sections: [
    {
      title: 'Why maintenance is non-optional',
      paras: [
        'A one-star crash spike can erase marketing spend. Stores remove apps that ignore target SDK deadlines. Users expect security and compatibility fixes.',
      ],
    },
    {
      title: 'Crash and analytics baseline',
      paras: [
        'Enable Crashlytics or equivalent from first production build. Define crash-free session targets and alert thresholds.',
      ],
      items: [
        'Firebase Analytics or Mixpanel for key funnels',
        'Play Vitals and Xcode Organizer for ANRs and hangs',
        'Support inbox tied to version numbers in tickets',
      ],
    },
    {
      title: 'OS and store policy cadence',
      paras: [
        'Plan yearly Android target SDK bumps and iOS Xcode upgrades. Read Play and App Store policy notes quarterly.',
      ],
    },
    {
      title: 'Dependency and plugin upgrades',
      paras: [
        'Monthly or quarterly upgrade windows beat yearly panic refactors. Run tests and release to internal tracks before production.',
      ],
    },
    {
      title: 'Hotfix versus planned releases',
      paras: [
        'Define SLA for P0 crashes — same-day hotfix path versus waiting for sprint end. Keep signing and CI ready.',
      ],
    },
    {
      title: 'UX tweaks from reviews',
      paras: [
        'Small clarity fixes improve ratings cheaply. Batch minor UX into maintenance releases instead of ignoring store comments.',
      ],
    },
    {
      title: 'Backend and API compatibility',
      paras: [
        'Mobile maintenance includes deprecating old API versions gracefully. Coordinate mobile force-upgrade only when necessary.',
      ],
    },
    {
      title: 'Retainer models that work',
      paras: [
        'Reserve hours for monitoring, upgrades, and small features. Document what is in-scope versus new project work to avoid disputes.',
      ],
    },
  ],
  cta: 'Ask for Crashlytics and a maintenance plan from day one — email code.moheeb@gmail.com.',
});

export const extraArticles = exportArticles;