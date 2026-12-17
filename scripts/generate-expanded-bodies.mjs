/**
 * Generates src/data/expandedBodies.ts with 900–1200 word bodies per slug.
 */
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { extraArticles } from './expanded-articles-extra.mjs';
import { build, countWords } from './article-utils.mjs';
import { padToMin, trimToMax } from './article-pads.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '../src/data/expandedBodies.ts');

const articles = {
  'hire-flutter-developer': build({
    intro: [
      'If you are searching how to hire a Flutter developer, a cross-platform mobile app engineer, or a Flutter Team Lead for Android and iOS, the decision should rest on production proof, not slide decks. You need someone who has shipped live apps on Google Play and the App Store, communicates clearly in English across time zones, and can own Flutter UI plus REST APIs, Firebase, or NestJS when your product needs more than widgets. I am Muhammad Moheeb — Mobile & Backend Team Lead with more than five years building Flutter and Dart apps, thirty plus store releases, and remote engagements for startups, agencies, and enterprise teams worldwide.',
      'This expanded guide walks through why companies hire Flutter talent, which skills matter beyond the widget catalog, how to evaluate portfolios, how remote delivery should work, what drives cost and timeline, and how to start an MVP brief that produces an accurate quote.',
    ],
    sections: [
      {
        title: 'Why teams hire Flutter developers in 2026',
        paras: [
          'Flutter remains one of the strongest choices for cross-platform mobile app development because one Dart codebase compiles to Android and iOS with near-native UI performance. That reduces cost versus maintaining separate Kotlin and Swift teams while still letting you ship polished consumer and business experiences. Companies hire Flutter developers when they need faster MVPs, consistent design systems, and easier long-term maintenance after launch on both stores.',
          'You will see Flutter in marketplaces, fintech trackers, government field tools, AI photo utilities, streaming and social products, and agency white-label apps. The common thread is speed to both stores without doubling QA for every feature.',
        ],
        items: [
          'Startup MVPs that must validate on Android and iOS together',
          'Products with APIs, Firebase Auth, chat, maps, or AI modules',
          'Agencies that need a reliable Flutter contractor or Team Lead',
          'Teams migrating from legacy native apps to a single codebase',
        ],
      },
      {
        title: 'Technical skills to verify before you sign',
        paras: [
          'A Senior Flutter developer should be fluent in state management (Riverpod, Bloc, or Provider — consistency matters more than fashion), navigation 2.0, localization, and testing critical flows. They should know when to use platform channels for unusual hardware and how to structure flavors for staging versus production.',
          'For most products you also want backend literacy: REST design, token refresh, file uploads, webhooks, and security basics. Firebase Auth, Firestore, Cloud Functions, FCM, and Crashlytics are common. Larger products often pair Flutter with NestJS or Express and PostgreSQL or MongoDB. Ask how they version APIs and document error codes for mobile clients.',
        ],
        items: [
          'Google Play and App Store release experience including rejections fixed',
          'Push notifications end to end — FCM tokens, APNs keys, foreground handling',
          'Payments: in-app purchases, Stripe, or regional gateways where relevant',
          'Performance: lists, images, maps, and release-mode crashes',
          'CI/CD: signed AAB/IPA builds and TestFlight / internal testing tracks',
        ],
      },
      {
        title: 'Portfolio proof that actually reduces risk',
        paras: [
          'Demand live Google Play and App Store links. GitHub demos are useful but do not prove release discipline, privacy compliance, or crash triage under real users. A strong portfolio shows product variety and honest role clarity — feature developer versus Team Lead versus backend owner.',
          'In interviews, pick one live app and ask: What was the hardest bug? How did you handle a store rejection? How do you monitor crashes after launch? Answers should be specific, with tools (Crashlytics, Sentry, Play Vitals) and timelines, not vague assurances.',
        ],
        items: [
          'Store URLs you can install today on your own phone',
          'Evidence of hard modules: maps, realtime chat, payments, AI pipelines',
          'References or repeat clients for longer engagements',
          'Clear English in written estimates and weekly updates',
        ],
      },
      {
        title: 'Seniority: freelancer vs Team Lead vs small squad',
        paras: [
          'A solo senior Flutter freelancer can deliver an MVP when scope is tight and you provide product decisions quickly. A Mobile & Backend Team Lead adds architecture choices, code review, mentoring if you have junior devs, and coordination with designers and QA. For complex marketplaces or multi-role apps, a lead plus one mid-level engineer often ships faster than one hero developer juggling everything.',
          'Match seniority to risk. Fintech, health, kids, or government apps need someone who has seen compliance and store scrutiny before. A low-risk utility app can move with a mid-level developer under good review from a lead.',
        ],
      },
      {
        title: 'Hiring Flutter developers remotely worldwide',
        paras: [
          'Most serious Flutter hires are remote. Success depends on process: agreed overlap hours, a single source of truth for tasks (Jira, Linear, Notion, or ClickUp), weekly installable builds, and written acceptance criteria per milestone. Time zone overlap of two to four hours daily is usually enough when communication is disciplined.',
          'You should retain ownership of GitHub, Play Console, App Store Connect, Firebase projects, domains, and API keys. A professional contractor expects that and documents handover. Insist on demo accounts for staging and on crash reporting enabled before production marketing spends.',
        ],
        items: [
          'Paid discovery or a small paid trial milestone before a large deposit',
          'Definition of done: tested on real Android and iOS devices',
          'Escrow or milestone payments tied to working builds, not hours alone',
          'Maintenance conversation before launch, not after an emergency',
        ],
      },
      {
        title: 'Interview questions that reveal real experience',
        paras: [
          'Ask technical questions tied to your product. If you need maps, ask about background location rules and battery. If you need OTP login, ask about Firebase phone auth quotas and reviewer bypass numbers. If you need subscriptions, ask about Play Billing and StoreKit reconciliation.',
          'Also test communication. Send a short written brief before the call and see if they respond with clarifying questions and a rough phase breakdown. Developers who only say “yes we can do everything” without scope pushback often cause expensive surprises mid-project.',
        ],
      },
      {
        title: 'Cost, timeline, and MVP scoping',
        paras: [
          'Mobile app development cost scales with screens, auth methods, payments, admin panels, realtime features, AI usage, and design polish — not with how simple the logo looks. A focused Flutter MVP targets one user job, one or two roles, and a credible store listing. Trying to ship Uber, Instagram, and a full ERP in version one is a portfolio of apps, not one quote.',
          'Ask for milestone pricing with testable deliverables: auth plus onboarding, core flow, notifications, payments, admin slice, store submission. Compare quotes by scope parity, not by headline hourly rate alone.',
        ],
      },
      {
        title: 'Engagement models: fixed scope, retainer, team augment',
        paras: [
          'Fixed-scope contracts work when requirements are documented and change is controlled. Retainers suit maintenance, plugin upgrades, and small feature slices after launch. Team augmentation fits when you already have product management and need a Flutter expert inside your sprint rhythm.',
          'Whatever model you choose, define how scope changes are priced and how bugs found in QA versus new feature requests are classified. That single clarification prevents most billing disputes.',
        ],
      },
      {
        title: 'How to start your Flutter project this week',
        paras: [
          'Send a short brief: who the user is, the problem you solve, must-have features, nice-to-haves, Android and iOS targets, and desired launch month. Attach reference apps, rough sketches, or Figma if you have them. Mention payments, chat, maps, AI, or admin needs upfront.',
          'A discovery call turns that into a phased feature list, timeline range, and recommendation on Firebase-only versus custom NestJS APIs. Whether you are a startup founder, agency producer, or enterprise product owner, starting with clarity saves weeks of rework.',
        ],
      },
    ],
    cta:
      'Ready to hire a Flutter developer or Mobile & Backend Team Lead for a remote project? Email code.moheeb@gmail.com — hybrid or fully remote, worldwide.',
  }),

  'cross-platform-mobile-app-development-flutter': build({
    intro: [
      'Cross-platform mobile app development with Flutter lets product teams ship Android and iOS apps from a single Dart codebase while keeping custom UI and strong performance. For startups and established companies that need both stores without doubling every feature, Flutter is often the best balance of speed, cost, and maintainability.',
      'I am Muhammad Moheeb — Mobile & Backend Team Lead. I deliver Flutter apps with Node.js, NestJS, Firebase, Play and App Store releases, and post-launch maintenance for clients worldwide. This guide explains when Flutter fits, how it compares to native Kotlin and Swift, what professional delivery looks like, and where teams still choose platform-specific code.',
    ],
    sections: [
      {
        title: 'What cross-platform means in practice',
        paras: [
          'Cross-platform does not mean “identical pixels on every device.” It means one engineering investment serves two store ecosystems, shared business logic, and coordinated releases. Flutter compiles to native ARM code and paints with its own engine, which is why animations and custom UI stay smooth compared with older hybrid web views.',
          'You still maintain platform specifics: push entitlements, in-app purchases, deep links, privacy manifests, and occasional platform channels. A good Flutter team plans those edges up front instead of pretending they do not exist.',
        ],
      },
      {
        title: 'When Flutter is the right product bet',
        paras: [
          'Flutter shines for consumer and B2B apps with rich UI, multiple screens, and API-driven content. It is proven for marketplaces, logistics trackers, social feeds, fintech dashboards, AI utilities, and internal field tools.',
          'Choose Flutter when your roadmap needs simultaneous Android and iOS releases, when you want one design system, and when your hardest features are mainstream plugins (maps, camera, payments) rather than experimental OS-only APIs on day one.',
        ],
        items: [
          'MVPs that must appear on both stores within one timeline',
          'Products integrating Firebase, REST, GraphQL, or realtime sockets',
          'Teams without budget for two native feature teams',
          'Apps that prioritize UI consistency across platforms',
        ],
      },
      {
        title: 'Flutter vs native Kotlin and Swift',
        paras: [
          'Native development maximizes access to brand-new OS APIs and can feel mandatory for certain hardware-heavy cases. It also means two codebases, two QA matrices, and often two designers keeping parity. Flutter reduces that duplication while remaining “good enough” for the vast majority of business and consumer apps.',
          'Many products start Flutter and add small native modules only where required. The mistake is declaring “native only” or “Flutter only” on ideology instead of on feature analysis.',
        ],
        items: [
          'Flutter: speed, shared logic, excellent custom UI',
          'Native: bleeding-edge OS features or unusual OEM integrations',
          'Hybrid: Flutter plus targeted platform channels for edge cases',
        ],
      },
      {
        title: 'Architecture that survives version two',
        paras: [
          'Professional Flutter delivery separates UI, state, and data layers clearly. Use consistent state management, repository patterns for APIs, and environment flavors so staging never points at production payments. Document navigation maps and error handling so new developers onboard fast.',
          'Backend choice matters alongside Flutter. Firebase-only accelerates auth, push, and simple data. NestJS with PostgreSQL fits complex roles, reporting, and third-party integrations. The mobile app should consume versioned APIs with predictable JSON errors, not ambiguous HTML failures.',
        ],
      },
      {
        title: 'Design, UX, and accessibility',
        paras: [
          'Flutter implements your design system; it does not replace design thinking. Budget time for empty states, loading skeletons, offline messaging, and accessible tap targets. Material and Cupertino widgets help, but branded apps need deliberate typography, color contrast, and motion that does not jank on mid-range Android devices.',
          'Test on small phones and large tablets where your audience uses them. Cross-platform success is measured in user comprehension, not only in developer convenience.',
        ],
      },
      {
        title: 'Quality assurance across two platforms',
        paras: [
          'One codebase still means two platform test surfaces. Run automated widget and integration tests for critical flows, but always validate on real iPhones and Android devices before store submission. Pay special attention to release builds: minification, ProGuard, and plugin stripping cause bugs that never appear in debug.',
          'Use internal testing tracks and TestFlight with stakeholders outside engineering. Product owners catch flow issues engineers miss.',
        ],
        items: [
          'Device lab: at least one recent iPhone and one mid-range Android',
          'Regression checklist before each store upload',
          'Crash reporting enabled in release from the first production build',
        ],
      },
      {
        title: 'Store release and cross-platform compliance',
        paras: [
          'Google Play and the App Store ask the same policy questions regardless of framework. Privacy policies, account deletion, permission strings, billing rules, and target SDK upgrades apply fully to Flutter apps. Cross-platform teams that ignore store operations until the last day lose launch weeks.',
          'Plan listing assets, demo logins, Data Safety forms, and reviewer notes as part of engineering delivery, not as marketing afterthoughts.',
        ],
      },
      {
        title: 'Performance and battery expectations',
        paras: [
          'Flutter performance is excellent when lists are built correctly, images are cached and sized, and heavy work stays off the UI isolate. Maps, background location, and sockets can drain battery if left unmanaged. Profile with DevTools before rewriting architecture.',
          'Users blame the app, not the framework. Measure, fix, and communicate improvements in release notes when you optimize hot paths.',
        ],
      },
      {
        title: 'Working with a Flutter team lead end to end',
        paras: [
          'A complete cross-platform engagement includes discovery, iterative builds, backend wiring, store submission, and maintenance planning. Ask potential partners how they handle rejections, crash spikes after OS updates, and dependency upgrades six months after launch.',
          'If you are evaluating Flutter for the first time, describe your riskiest feature honestly. A credible lead will tell you when plugins are mature, when to budget native help, and when to simplify scope for version one.',
        ],
      },
    ],
    cta:
      'Planning cross-platform mobile app development with Flutter? Email code.moheeb@gmail.com for scope, timeline, and store strategy — worldwide remote delivery.',
  }),
};

Object.assign(articles, extraArticles);

/** Bodies maintained directly in posts.ts (hand-improved). */
const skipExpanded = new Set(['app-maintenance-after-launch']);

for (const [slug, blocks] of Object.entries(articles)) {
  if (skipExpanded.has(slug)) {
    delete articles[slug];
    continue;
  }
  // Unique topic content only (no shared pads). Target ~850–1100 distinct words.
  padToMin(blocks, 850, slug);
  trimToMax(blocks, 1200, 800);
}
function serializeBlocks(blocks) {
  const lines = [];
  for (const b of blocks) {
    if (b.type === 'list') {
      lines.push('      { type: \'list\', items: [');
      for (const item of b.items) {
        lines.push(`        ${JSON.stringify(item)},`);
      }
      lines.push('      ] },');
    } else if (b.type === 'tip') {
      lines.push(`      tip(${JSON.stringify(b.text)}),`);
    } else {
      lines.push(`      { type: ${JSON.stringify(b.type)}, text: ${JSON.stringify(b.text)} },`);
    }
  }
  return lines.join('\n');
}

let header = `import type { Block } from './posts';

const tip = (text: string): Block => ({ type: 'tip', text });

export const expandedBodies: Record<string, Block[]> = {
`;

let body = '';
for (const [slug, blocks] of Object.entries(articles)) {
  let w = countWords(blocks);
  if (w > 1200) console.error(`WARN ${slug} has ${w} words (over 1200)`);
  if (w < 850) console.error(`FAIL ${slug} only ${w} words`);
  body += `  ${JSON.stringify(slug)}: [\n${serializeBlocks(blocks)}\n  ],\n`;
}

const footer = `};
`;

writeFileSync(outPath, header + body + footer);
console.log('Wrote', outPath, 'slugs:', Object.keys(articles).length);