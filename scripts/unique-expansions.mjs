/** Auto-unique expansions — distinct per slug */
export const uniqueExpansions = {
  "fix-flutter-app-crash-white-screen": [
    {
      "type": "p",
      "text": "White screens after an OS update often come from a plugin that assumed an old Activity lifecycle. Diff your pubspec.lock against the last good release, read changelogs for camera, maps, and webview plugins, and retest splash → home on a clean install. Symbolicate native stacks; a crash in libflutter.so with a Dart frame above it still points to application code."
    },
    {
      "type": "p",
      "text": "Logging strategy matters: breadcrumb the auth gate, remote config fetch, and first navigation. If the app dies before Crashlytics starts, use a tiny native logger or deferred component check. For iOS, confirm the main storyboard or FlutterViewController is still the entry after Info.plist edits. For Android, confirm the Application class initializes Firebase before runApp."
    },
    {
      "type": "p",
      "text": "Hot reload never proves release stability. Gate merges on a CI job that builds --release and runs a smoke Maestro or integration_test login. Teams that only demo on debug builds discover white screens on launch day."
    }
  ],
  "fix-slow-flutter-app-and-battery-drain": [
    {
      "type": "p",
      "text": "Shader compilation jank on first run can look like a slow app. Warm shaders where Flutter tooling allows, shrink image decode sizes, and avoid encoding huge photos on the UI isolate. Move heavy JSON parse and image work to compute isolates with clear progress UI."
    },
    {
      "type": "p",
      "text": "Maps and animated markers drain batteries when they rebuild every GPS tick. Throttle location to the accuracy the product needs. Chat typing indicators and presence pings should back off when the app is backgrounded. Review Workmanager and background fetch intervals — aggressive sync schedules are a silent battery killer and a one-star review magnet."
    },
    {
      "type": "p",
      "text": "Compare Android Vitals stuck, frozen frames, and excessive wakeups after each release. If a new screen correlates with battery complaints, profile that route in DevTools before adding features on top."
    }
  ],
  "fix-push-notifications-not-working": [
    {
      "type": "p",
      "text": "Enterprise MDMs and battery savers silently drop notifications. Document that for support. Confirm your FCM server key or HTTP v1 service account is the one CI uses in production, not a stale staging credential. Rotate keys without leaving old tokens orphaned."
    },
    {
      "type": "p",
      "text": "Notification payloads should include a stable type field so Flutter can route to chat, order, or marketing screens. Test both data-only and notification messages. On iOS, provisional authorization changes UX — decide if you need full banners for transactional alerts."
    },
    {
      "type": "p",
      "text": "Localize notification titles for your top markets. Empty titles or placeholder copy look broken and get disabled by users permanently."
    },
    {
      "type": "p",
      "text": "Debug with the Firebase console message composer against a known debug token, then against a production token from a TestFlight build. If console delivery works but your NestJS sender fails, the bug is credentials or payload shape — not Flutter. If neither works, fix APNs key or Android package name mismatch first."
    },
    {
      "type": "p",
      "text": "Notification channels on Android must match importance for alarms versus marketing. Misconfigured channels make users think push is “broken” when the OS silently downgraded the channel after they toggled settings."
    }
  ],
  "fix-flutter-build-failures": [
    {
      "type": "p",
      "text": "When Xcode says a plugin lacks a module map, check that you opened Runner.xcworkspace not the .xcodeproj. When Android complains about duplicate classes, hunt for conflicting Play Services versions forced by plugins — align with a resolution strategy carefully documented for the next upgrade."
    },
    {
      "type": "p",
      "text": "Kernel panic style failures in CI often mean the machine image OS drifted. Pin macOS runners and Flutter versions for release tags. Keep a script that prints flutter doctor -v into every failing CI log so remote debugging starts with facts."
    },
    {
      "type": "p",
      "text": "For flavors, ensure applicationId suffixes and bundle IDs match Firebase and OAuth clients. Building the wrong flavor against production Firebase is a common “auth works in CI demo, fails in store” story."
    },
    {
      "type": "p",
      "text": "Keep a golden branch that always builds. When a plugin upgrade breaks compile, bisect by reverting pubspec entries one at a time. Document the working Flutter version in README and CI so contractors do not invent a new toolchain on day one."
    },
    {
      "type": "p",
      "text": "Codesign errors after macOS updates are common — unlock the keychain in CI, verify the distribution certificate is not expired, and ensure the provisioning profile includes the push and associated domain entitlements your product needs."
    }
  ],
  "fix-api-errors-timeouts-500": [
    {
      "type": "p",
      "text": "Contract tests between NestJS and Flutter catch breaking field renames before QA. Publish OpenAPI or a shared JSON schema and fail CI when the mobile client uses unknown required fields. For GraphQL, watch nullable versus non-null regressions that crash generated parsers."
    },
    {
      "type": "p",
      "text": "Circuit breakers on the client protect UX when a dependency is down: show cached home content and a banner instead of a full-screen error. Prefer idempotency keys for checkout POSTs so double taps do not double charge."
    },
    {
      "type": "p",
      "text": "Synthetic monitoring of critical endpoints from multiple regions explains “works for me” timeouts. If only one country fails, suspect CDN or DNS — not Flutter."
    },
    {
      "type": "p",
      "text": "Teach Flutter to distinguish offline (no socket) from online-but-500. Offline should open cached content; 500 should show retry with a ticket code. Mixing those states creates support noise and duplicate bug reports."
    },
    {
      "type": "p",
      "text": "Load test the endpoints your home screen hits on launch. A single unindexed query that is fine for one user collapses when a marketing campaign opens the app for thousands of sessions in a minute."
    }
  ],
  "fix-firebase-auth-issues": [
    {
      "type": "p",
      "text": "Multi-factor and phone auth abuse vectors mean you should rate-limit OTP sends per device and IP on Cloud Functions. Log Auth error codes to analytics — operation-not-allowed and invalid-app-credential point to console misconfiguration, not Flutter bugs."
    },
    {
      "type": "p",
      "text": "Anonymous upgrade flows need careful linking so cart data survives. Document the sequence: anonymous UID → credential link → token refresh → profile merge. Missing that sequence looks like “users lose data after Google login.”"
    },
    {
      "type": "p",
      "text": "Web and admin panels sharing the same Firebase project need authorized domains and App Check decisions that do not break mobile. Coordinate releases when App Check enforcement flips to enforced."
    },
    {
      "type": "p",
      "text": "Store screenshot videos of Google and Apple sign-in for review notes when flows are complex. If you use blocking functions, ensure they fail open or with a clear message — a hanging blocking function looks like a frozen Flutter spinner."
    },
    {
      "type": "p",
      "text": "When migrating auth providers, plan UID mapping. Losing the primary key of user data during “login upgrade” is a product-ending event; test migrations on a copy of production data."
    }
  ],
  "backend-nestjs-nodejs-for-flutter": [
    {
      "type": "p",
      "text": "File uploads should go through signed URLs to object storage, not multi-megabyte JSON into NestJS. Webhooks from Stripe or payment providers need raw body verification and idempotent handlers. Flutter only receives the final order state via API or push."
    },
    {
      "type": "p",
      "text": "Role-based access belongs in guards, not scattered if statements. Map roles to permissions once and reuse across modules. Soft deletes and audit columns save support time when a user disputes an action."
    },
    {
      "type": "p",
      "text": "Observability: OpenTelemetry traces from NestJS request to DB query help when mobile reports “spinner forever.” Attach the requestId Flutter already shows in the error dialog."
    },
    {
      "type": "p",
      "text": "DTO validation with class-validator should reject unknown fields in production if you want forward compatibility to be explicit. Flutter should not send experimental keys to prod by accident from a debug build."
    },
    {
      "type": "p",
      "text": "Use feature flags server-side to disable expensive modules without forcing an app update. Mobile release trains are slower than API flags."
    }
  ],
  "fix-database-indexes-and-slow-queries": [
    {
      "type": "p",
      "text": "Denormalize carefully for mobile feeds: a precomputed summary document can turn twenty reads into one. But update paths must keep summaries consistent — use transactions or Cloud Functions triggers. Measure before and after with production-like data volume; indexes that help staging with 100 rows can still fail at 10 million."
    },
    {
      "type": "p",
      "text": "Connection pooling and statement timeouts protect NestJS under load. Long migrations should be expandable without locking the table Flutter depends on for login. Schedule heavy analytics queries off the primary if they compete with OLTP."
    },
    {
      "type": "p",
      "text": "When Firestore bills spike, look for chat listeners left open on disposed screens — a Flutter lifecycle bug can look like a database problem."
    },
    {
      "type": "p",
      "text": "Create a “slow query of the week” review in your backend ritual. Paste EXPLAIN plans into the ticket before optimizing Flutter spinners. Often the mobile team is waiting on a missing index, not a missing widget."
    },
    {
      "type": "p",
      "text": "For search, prefer a dedicated search store or trigram indexes over leading-wildcard LIKE queries. Mobile users type quickly; bad search SQL becomes a timeout under load."
    }
  ],
  "aso-google-play-app-store-seo": [
    {
      "type": "p",
      "text": "Competitor gap analysis: note which screenshot slots they use for social proof versus feature callouts. Test icon color contrast at small sizes. Seasonal creatives (Ramadan, Black Friday, back-to-school) can lift conversion if the binary still matches the promise."
    },
    {
      "type": "p",
      "text": "Respond to reviews that mention missing features with roadmap honesty — users and ranking systems notice engagement. Avoid keyword stuffing that reads like spam; both stores have cracked down on irrelevant metadata."
    },
    {
      "type": "p",
      "text": "Localization is not translation alone — screenshot captions and cultural examples matter. A fintech app in Pakistan needs different social proof than a US fitness app. Budget for native speakers to review metadata."
    },
    {
      "type": "p",
      "text": "Track organic vs paid install cohorts after creative changes so you know whether ASO or ads moved the needle."
    }
  ],
  "seo-for-app-landing-pages": [
    {
      "type": "p",
      "text": "Technical SEO for app sites: unique title tags per language, canonical URLs, sitemap entries for blog guides, and compressed WebP screenshots. Avoid blocking Googlebot from store badge assets. Schema.org SoftwareApplication markup can clarify platform and rating when accurate."
    },
    {
      "type": "p",
      "text": "Paid social traffic still needs a fast landing page; a five-second LCP wastes ad spend. Put the primary CTA above the fold on mobile web — most app buyers browse on phones."
    },
    {
      "type": "p",
      "text": "Blog guides like crash fixes and hiring posts support the landing page by ranking long-tail queries and linking to store badges with consistent anchor text. Internal links should not dump everyone only to home; deep-link to pricing or contact when intent is commercial."
    },
    {
      "type": "p",
      "text": "Use server-rendered or prerendered meta tags so social previews and crawlers see your Flutter portfolio keywords without waiting on client JS."
    }
  ],
  "keyword-research-for-apps-and-saas": [
    {
      "type": "p",
      "text": "Build a simple sheet: phrase, intent (aso/web/hire), competition, and where it appears (title, subtitle, H1, blog). Revisit quarterly. When a phrase converts in ads but not organic, your listing may need creative, not more adjectives."
    },
    {
      "type": "p",
      "text": "Negative keywords matter for hire-intent pages so you do not attract free tutorial seekers when you sell delivery. Align blog topics with phrases you can win — crash fixes and store guides often convert better than generic “best frameworks” essays."
    },
    {
      "type": "p",
      "text": "Cluster phrases into hire, fix, and learn intents. Hire pages should talk delivery and proof. Fix pages should talk steps and tools. Learn pages can be broader but should still CTA to contact when the reader is stuck."
    },
    {
      "type": "p",
      "text": "Revisit keyword maps after each major feature launch — new capabilities unlock new honest phrases you can rank for."
    }
  ],
  "ai-features-in-flutter-apps": [
    {
      "type": "p",
      "text": "Offline-first AI is rare; design for airplane mode with clear disabled states. Prefetch models only when on Wi-Fi if you ship on-device ML. For cloud AI, show estimated wait and cancel. Users forgive slow AI if progress is honest; they uninstall silent freezes."
    },
    {
      "type": "p",
      "text": "Evaluate vendors on data retention, region, and abuse policy — not only demos. Your store privacy answers must match the vendor contract."
    },
    {
      "type": "p",
      "text": "Measure task success, not model novelty: percent of uploads that produce a usable result, time to first result, and refund or retry rate. Those metrics tell you whether AI belongs in the critical path."
    },
    {
      "type": "p",
      "text": "Provide a non-AI fallback path for core flows so an outage at the model vendor does not brick checkout or onboarding."
    }
  ],
  "fix-ai-api-cost-and-latency": [
    {
      "type": "p",
      "text": "Set budget alarms in the cloud console and in your NestJS metering layer. Kill switches should disable AI features without taking down login. Prefer smaller models for classification and reserve large models for rare generative tasks."
    },
    {
      "type": "p",
      "text": "Batch embeddings overnight when possible. For chat, cap context windows and summarize history server-side instead of resending entire threads from Flutter on every message."
    },
    {
      "type": "p",
      "text": "Expose a cost dashboard to product owners weekly. Surprise bills destroy trust faster than slow responses. Pair cost with conversion so cuts do not remove the only feature that sells."
    },
    {
      "type": "p",
      "text": "Prefer async jobs for anything over a few seconds. Flutter awaits with skeletons; NestJS workers call the model; FCM completes the loop."
    },
    {
      "type": "p",
      "text": "When demos look fine on Wi-Fi but production users on 4G cancel, split metrics by network class. Compress prompts, stream partial results, and cancel in-flight calls when the user leaves the screen so you do not pay for abandoned generations."
    }
  ],
  "ai-content-moderation-and-safety": [
    {
      "type": "p",
      "text": "Age-gating and NSFW classifiers are not optional for open social apps. Shadow-ban or quarantine flows beat silent deletion for appeals. Train support staff on escalation. Document government takedown requests if you operate in regulated markets."
    },
    {
      "type": "p",
      "text": "When AI generates images users can share, watermark or metadata policies may apply. Decide before launch, not after a viral incident."
    },
    {
      "type": "p",
      "text": "Write community guidelines in plain language and show them before the first upload. Education reduces abusive content better than silent filters alone."
    },
    {
      "type": "p",
      "text": "Red-team your prompts for jailbreaks if users can supply free text to a model that can produce disallowed content. Server-side allowlists beat client-side hopes."
    },
    {
      "type": "p",
      "text": "Publish an appeals email and SLA. Users who feel banned without recourse raid store reviews. Keep evidence packages for each enforcement action so you can explain decisions to platforms and counsel if needed."
    }
  ],
  "before-you-hire-an-app-developer": [
    {
      "type": "p",
      "text": "Budget ranges should include design, backend, store accounts, and three months of maintenance — not only “Flutter screens.” Ask for assumptions in writing. If a bid ignores push, analytics, or admin, it is not cheaper; it is incomplete."
    },
    {
      "type": "p",
      "text": "Check references for communication under deadline pressure. A skilled coder who vanishes during review week is more expensive than a slightly higher rate with reliable overlap hours."
    },
    {
      "type": "p",
      "text": "Decide communication tools up front: issue tracker, chat, and weekly demo. Ambiguity about “where decisions live” creates rework. Put acceptance criteria in the ticket, not only in chat history."
    },
    {
      "type": "p",
      "text": "If you need government or enterprise compliance, say so in the first brief — it changes architecture and cost more than another screen."
    }
  ],
  "why-flutter-for-your-app": [
    {
      "type": "p",
      "text": "Team shape: one strong Flutter lead plus designers and a backend can outperform two thin native teams for mid-market products. Hiring pools for Dart continue to grow; training a React web developer into Flutter is often faster than staffing separate iOS and Android seniors."
    },
    {
      "type": "p",
      "text": "Evaluate plugin maturity for your top three features. If all three are mainstream (maps, payments, push), Flutter risk is low. If you need bleeding-edge ARKit experiments, budget native collaboration."
    },
    {
      "type": "p",
      "text": "Compare total cost of ownership across two years: two native teams versus one Flutter team plus occasional native specialists. Include hiring time, not only salaries. Time-to-hire often dominates early-stage burn."
    },
    {
      "type": "p",
      "text": "Flutter web and desktop may matter later; even if you ship mobile first, shared Dart logic can extend. Do not force web on day one unless the product needs it."
    }
  ],
  "app-maintenance-after-launch": [
    {
      "type": "p",
      "text": "Track crash-free users as a KPI next to downloads. Schedule dependency upgrades monthly in a staging flavor. When Google Play requires a new target SDK, treat it as a planned sprint, not a surprise. Keep release notes user-facing and technical changelogs internal."
    },
    {
      "type": "p",
      "text": "Retainer contracts should define response times for P0 crashes versus cosmetic bugs. Clarity prevents resentment when something breaks on a holiday weekend."
    },
    {
      "type": "p",
      "text": "Keep a rollback binary ready on both stores when you ship risky migrations. Staged rollouts on Play and phased release on Apple reduce blast radius."
    },
    {
      "type": "p",
      "text": "Retirement plans for old OS versions should be communicated in-app. Supporting infinite OS versions forever is not maintenance — it is paralysis."
    },
    {
      "type": "p",
      "text": "After each OS major release, run a two-day smoke on login, push, payments, and the top three screens. File bugs before users do. That habit is the difference between maintenance and firefighting."
    }
  ],
  "fix-play-store-app-store-rejection": [
    {
      "type": "p",
      "text": "Before every production upload I run a rejection preflight: privacy policy URL returns 200, account deletion is reachable in four taps or fewer, payments use the correct store product IDs, and the reviewer note includes a working password. Most “surprise” rejections are items that were true in staging and false in the production flavor."
    },
    {
      "type": "p",
      "text": "Play policy and App Review are not the same checklist. Apple may demand sign-in with Apple when you offer other social logins; Google may demand a clear prominent disclosure for sensitive permissions. Map each requirement to a ticket before code freeze so legal copy and engineering land in the same build."
    }
  ]
};
