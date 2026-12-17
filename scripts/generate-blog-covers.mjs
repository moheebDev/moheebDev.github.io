import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '../public/blog-covers');
mkdirSync(outDir, { recursive: true });

/** Topic-specific cover art: clear subject so each post looks different and on-topic. */
const covers = {
  'hire-flutter-developer': {
    bg: ['#071210', '#064e3b'],
    label: 'FEATURED · HIRING',
    title: 'Hire a Flutter Developer',
    art: 'handshake',
  },
  'cross-platform-mobile-app-development-flutter': {
    bg: ['#0b1220', '#0e7490'],
    label: 'FLUTTER',
    title: 'Cross-Platform Apps',
    art: 'two-phones',
  },
  'hire-remote-mobile-app-developer': {
    bg: ['#071a1c', '#0f766e'],
    label: 'REMOTE · HIRE',
    title: 'Hire Remote Mobile Developer',
    art: 'video-call',
  },
  'fix-play-store-app-store-rejection': {
    bg: ['#1a0a0a', '#9f1239'],
    label: 'FIXES',
    title: 'Store Rejection Fix',
    art: 'store-reject',
  },
  'fix-flutter-app-crash-white-screen': {
    bg: ['#1a0a0a', '#be123c'],
    label: 'CRASH',
    title: 'White Screen / Crash',
    art: 'crash',
  },
  'fix-slow-flutter-app-and-battery-drain': {
    bg: ['#1a1008', '#92400e'],
    label: 'PERFORMANCE',
    title: 'Slow App & Battery Drain',
    art: 'battery',
  },
  'fix-push-notifications-not-working': {
    bg: ['#0b1220', '#1e3a8a'],
    label: 'FCM · APNs',
    title: 'Push Notifications Fix',
    art: 'bell',
  },
  'fix-flutter-build-failures': {
    bg: ['#0b1220', '#7c2d12'],
    label: 'BUILD',
    title: 'Gradle · Xcode · Pods',
    art: 'terminal',
  },
  'fix-api-errors-timeouts-500': {
    bg: ['#0b1220', '#92400e'],
    label: 'API',
    title: 'Timeouts · 401 · 500',
    art: 'api',
  },
  'fix-firebase-auth-issues': {
    bg: ['#0b1220', '#c2410c'],
    label: 'AUTH',
    title: 'Firebase Auth Fix',
    art: 'lock',
  },
  'backend-nestjs-nodejs-for-flutter': {
    bg: ['#0b1220', '#a16207'],
    label: 'BACKEND',
    title: 'NestJS · Node · Firebase',
    art: 'server',
  },
  'fix-database-indexes-and-slow-queries': {
    bg: ['#0b1220', '#854d0e'],
    label: 'DATABASE',
    title: 'Indexes & Queries',
    art: 'database',
  },
  'aso-google-play-app-store-seo': {
    bg: ['#0b1220', '#0369a1'],
    label: 'ASO',
    title: 'Play & App Store SEO',
    art: 'store',
  },
  'seo-for-app-landing-pages': {
    bg: ['#0b1220', '#0c4a6e'],
    label: 'LANDING · SEO',
    title: 'App Landing Pages',
    art: 'browser',
  },
  'keyword-research-for-apps-and-saas': {
    bg: ['#0b1220', '#0f172a'],
    label: 'ASO · RESEARCH',
    title: 'Keyword Research for Apps',
    art: 'search',
  },
  'ai-features-in-flutter-apps': {
    bg: ['#12081f', '#6d28d9'],
    label: 'AI',
    title: 'AI in Flutter Apps',
    art: 'ai',
  },
  'fix-ai-api-cost-and-latency': {
    bg: ['#12081f', '#5b21b6'],
    label: 'AI COST',
    title: 'API Cost & Latency',
    art: 'gauge',
  },
  'ai-content-moderation-and-safety': {
    bg: ['#12081f', '#4c1d95'],
    label: 'SAFETY',
    title: 'AI Moderation',
    art: 'shield',
  },
  'before-you-hire-an-app-developer': {
    bg: ['#0b1220', '#047857'],
    label: 'CHECKLIST',
    title: 'Before You Hire',
    art: 'checklist',
  },
  'what-affects-app-cost': {
    bg: ['#0b1220', '#166534'],
    label: 'COST',
    title: 'App Cost & Timeline',
    art: 'cost',
  },
  'why-flutter-for-your-app': {
    bg: ['#0b1220', '#0e7490'],
    label: 'FLUTTER',
    title: 'Why Choose Flutter',
    art: 'flutter',
  },
  'publishing-on-google-play-and-app-store': {
    bg: ['#0b1220', '#1d4ed8'],
    label: 'PUBLISH',
    title: 'Play & App Store',
    art: 'rocket',
  },
  'app-maintenance-after-launch': {
    bg: ['#1a0a0a', '#9f1239'],
    label: 'MAINTAIN',
    title: 'After Launch Care',
    art: 'wrench',
  },
};

function artSvg(kind) {
  switch (kind) {
    case 'handshake':
      return `<g transform="translate(560,80)">
        <!-- Premium hire card -->
        <rect x="0" y="20" width="540" height="360" rx="24" fill="#0a1f1a" stroke="#134e4a" stroke-width="2"/>
        <rect x="0" y="20" width="540" height="8" rx="4" fill="#34d399"/>
        <!-- Avatar -->
        <circle cx="90" cy="110" r="42" fill="#115e59"/>
        <circle cx="90" cy="100" r="18" fill="#5eead4"/>
        <path d="M58 145 C58 125 122 125 122 145" fill="#5eead4"/>
        <text x="160" y="100" fill="#ecfdf5" font-family="ui-sans-serif,system-ui,sans-serif" font-size="26" font-weight="700">Flutter Developer</text>
        <text x="160" y="128" fill="#5eead4" font-family="ui-monospace,monospace" font-size="14">Mobile &amp; Backend Team Lead</text>
        <rect x="160" y="144" width="150" height="26" rx="13" fill="#064e3b" stroke="#34d399" stroke-width="1"/>
        <circle cx="176" cy="157" r="5" fill="#34d399"/>
        <text x="190" y="161" fill="#a7f3d0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Available worldwide</text>
        <!-- Skill chips -->
        <rect x="40" y="200" width="90" height="32" rx="16" fill="#134e4a"/>
        <text x="85" y="220" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Flutter</text>
        <rect x="140" y="200" width="70" height="32" rx="16" fill="#134e4a"/>
        <text x="175" y="220" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Dart</text>
        <rect x="220" y="200" width="90" height="32" rx="16" fill="#134e4a"/>
        <text x="265" y="220" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Android</text>
        <rect x="320" y="200" width="60" height="32" rx="16" fill="#134e4a"/>
        <text x="350" y="220" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">iOS</text>
        <rect x="390" y="200" width="100" height="32" rx="16" fill="#134e4a"/>
        <text x="440" y="220" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Firebase</text>
        <!-- Stats -->
        <text x="50" y="280" fill="#34d399" font-family="ui-sans-serif,system-ui,sans-serif" font-size="28" font-weight="700">30+</text>
        <text x="50" y="304" fill="#64748b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Live apps</text>
        <text x="180" y="280" fill="#34d399" font-family="ui-sans-serif,system-ui,sans-serif" font-size="28" font-weight="700">5+</text>
        <text x="180" y="304" fill="#64748b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Years</text>
        <text x="290" y="280" fill="#34d399" font-family="ui-sans-serif,system-ui,sans-serif" font-size="28" font-weight="700">Remote</text>
        <text x="290" y="304" fill="#64748b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Hybrid worldwide</text>
        <!-- CTA -->
        <rect x="40" y="330" width="200" height="36" rx="18" fill="#34d399"/>
        <text x="140" y="353" text-anchor="middle" fill="#064e3b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="14" font-weight="700">Hire Flutter talent</text>
        <!-- Mini phones -->
        <rect x="420" y="255" width="48" height="90" rx="8" fill="#022c22" stroke="#2dd4bf" stroke-width="2"/>
        <rect x="428" y="265" width="32" height="55" rx="3" fill="#115e59"/>
        <rect x="475" y="245" width="48" height="90" rx="8" fill="#022c22" stroke="#5eead4" stroke-width="2"/>
        <rect x="483" y="255" width="32" height="55" rx="3" fill="#0f766e"/>
      </g>`;
    case 'two-phones':
      return `<g transform="translate(700,140)">
        <rect x="0" y="20" width="70" height="130" rx="12" fill="#22d3ee" opacity=".35" stroke="#67e8f9" stroke-width="3"/>
        <rect x="90" y="0" width="70" height="130" rx="12" fill="#22d3ee" opacity=".55" stroke="#a5f3fc" stroke-width="3"/>
        <rect x="100" y="20" width="50" height="80" rx="4" fill="#083344"/>
        <rect x="10" y="40" width="50" height="80" rx="4" fill="#083344"/>
      </g>`;
    case 'video-call':
      return `<g transform="translate(560,75)">
        <!-- Laptop / video call frame -->
        <rect x="20" y="40" width="500" height="300" rx="16" fill="#0f172a" stroke="#134e4a" stroke-width="2"/>
        <rect x="20" y="40" width="500" height="36" rx="16" fill="#134e4a"/>
        <rect x="20" y="60" width="500" height="16" fill="#134e4a"/>
        <circle cx="44" cy="58" r="5" fill="#5eead4" opacity=".5"/>
        <circle cx="62" cy="58" r="5" fill="#5eead4" opacity=".5"/>
        <circle cx="80" cy="58" r="5" fill="#5eead4" opacity=".5"/>
        <text x="270" y="62" text-anchor="middle" fill="#99f6e4" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Remote standup · Flutter</text>
        <!-- Main participant -->
        <rect x="48" y="100" width="280" height="200" rx="14" fill="#042f2e"/>
        <circle cx="188" cy="175" r="36" fill="#115e59"/>
        <circle cx="188" cy="165" r="16" fill="#5eead4"/>
        <path d="M158 210 C158 190 218 190 218 210" fill="#5eead4"/>
        <text x="188" y="250" text-anchor="middle" fill="#ccfbf1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="14" font-weight="600">Remote engineer</text>
        <text x="188" y="272" text-anchor="middle" fill="#5eead4" font-family="ui-monospace,monospace" font-size="11">Flutter · Android · iOS</text>
        <!-- Side tiles: timezone / client -->
        <rect x="348" y="100" width="150" height="90" rx="12" fill="#042f2e"/>
        <circle cx="390" cy="135" r="18" fill="#0f766e"/>
        <circle cx="390" cy="130" r="8" fill="#99f6e4"/>
        <text x="420" y="132" fill="#ecfdf5" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Client</text>
        <text x="420" y="150" fill="#5eead4" font-family="ui-monospace,monospace" font-size="10">UTC+1</text>
        <rect x="348" y="205" width="150" height="95" rx="12" fill="#042f2e"/>
        <text x="423" y="245" text-anchor="middle" fill="#34d399" font-family="ui-sans-serif,system-ui,sans-serif" font-size="22" font-weight="700">✓</text>
        <text x="423" y="272" text-anchor="middle" fill="#99f6e4" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Async delivery</text>
        <!-- Laptop base -->
        <path d="M0 340 H540 L520 365 H20 Z" fill="#1e293b"/>
        <rect x="200" y="348" width="140" height="6" rx="3" fill="#334155"/>
        <!-- Globe hint -->
        <circle cx="500" y="30" r="28" fill="none" stroke="#2dd4bf" stroke-width="2" opacity=".5"/>
        <ellipse cx="500" cy="30" rx="12" ry="28" fill="none" stroke="#2dd4bf" stroke-width="1.5" opacity=".5"/>
        <line x1="472" y1="30" x2="528" y2="30" stroke="#2dd4bf" stroke-width="1.5" opacity=".5"/>
      </g>`;
    case 'store-reject':
      return `<g transform="translate(720,150)">
        <rect x="-20" y="10" width="120" height="150" rx="16" fill="#fb7185" opacity=".35" stroke="#fda4af" stroke-width="3"/>
        <path d="M20 70 L60 110 M60 70 L20 110" stroke="#fecdd3" stroke-width="10" stroke-linecap="round"/>
        <text x="40" y="50" text-anchor="middle" fill="#fecdd3" font-family="ui-monospace,monospace" font-size="18" font-weight="700">REJECTED</text>
      </g>`;
    case 'crash':
      return `<g transform="translate(720,150)">
        <rect x="10" y="10" width="100" height="160" rx="14" fill="#fff" opacity=".85"/>
        <path d="M40 50 L70 90 L50 90 L80 140 L45 100 L65 100 Z" fill="#e11d48"/>
        <text x="60" y="185" text-anchor="middle" fill="#fecdd3" font-family="ui-monospace,monospace" font-size="16">CRASH</text>
      </g>`;
    case 'battery':
      return `<g transform="translate(580,70)">
        <!-- Phone with jank + low battery -->
        <rect x="200" y="30" width="200" height="400" rx="32" fill="#0f172a" stroke="#78350f" stroke-width="4"/>
        <rect x="214" y="58" width="172" height="320" rx="10" fill="#1c1917"/>
        <rect x="265" y="42" width="70" height="6" rx="3" fill="#44403c"/>
        <circle cx="300" cy="400" r="12" fill="#292524"/>
        <!-- Laggy list rows -->
        <rect x="228" y="80" width="144" height="28" rx="6" fill="#44403c" opacity=".9"/>
        <rect x="228" y="120" width="100" height="28" rx="6" fill="#57534e" opacity=".55"/>
        <rect x="228" y="160" width="144" height="28" rx="6" fill="#44403c" opacity=".75"/>
        <rect x="228" y="200" width="80" height="28" rx="6" fill="#57534e" opacity=".4"/>
        <text x="300" y="260" text-anchor="middle" fill="#fbbf24" font-family="ui-monospace,monospace" font-size="13">FPS 32 · jank</text>
        <!-- Battery badge on phone -->
        <rect x="248" y="290" width="104" height="44" rx="10" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
        <rect x="258" y="302" width="70" height="20" rx="4" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <rect x="328" y="307" width="8" height="10" rx="2" fill="#fbbf24"/>
        <rect x="262" y="306" width="18" height="12" rx="2" fill="#ef4444"/>
        <text x="300" y="350" text-anchor="middle" fill="#fca5a5" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Battery drain</text>
        <!-- DevTools panel -->
        <rect x="0" y="80" width="180" height="260" rx="14" fill="#0c0a09" stroke="#a16207" stroke-width="2"/>
        <text x="16" y="110" fill="#fbbf24" font-family="ui-monospace,monospace" font-size="12">Flutter DevTools</text>
        <text x="16" y="140" fill="#a8a29e" font-family="ui-monospace,monospace" font-size="11">rebuilds  ↑</text>
        <rect x="16" y="155" width="148" height="8" rx="4" fill="#44403c"/>
        <rect x="16" y="155" width="120" height="8" rx="4" fill="#f59e0b"/>
        <text x="16" y="190" fill="#a8a29e" font-family="ui-monospace,monospace" font-size="11">GPU jank</text>
        <rect x="16" y="205" width="148" height="8" rx="4" fill="#44403c"/>
        <rect x="16" y="205" width="95" height="8" rx="4" fill="#ef4444"/>
        <text x="16" y="240" fill="#a8a29e" font-family="ui-monospace,monospace" font-size="11">CPU / battery</text>
        <rect x="16" y="255" width="148" height="8" rx="4" fill="#44403c"/>
        <rect x="16" y="255" width="130" height="8" rx="4" fill="#dc2626"/>
        <text x="16" y="300" fill="#fde68a" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">Profile → fix rebuilds</text>
        <!-- Heat waves -->
        <path d="M420 120 C440 140, 440 160, 420 180" fill="none" stroke="#f97316" stroke-width="3" opacity=".7"/>
        <path d="M435 110 C460 140, 460 170, 435 200" fill="none" stroke="#fb923c" stroke-width="2.5" opacity=".5"/>
        <text x="450" y="230" fill="#fdba74" font-family="ui-monospace,monospace" font-size="11">hot</text>
      </g>`;
    case 'bell':
      return `<g transform="translate(700,70) scale(0.92)">
        <rect x="90" y="20" width="190" height="390" rx="32" fill="#0f172a" stroke="#475569" stroke-width="4"/>
        <rect x="102" y="48" width="166" height="310" rx="10" fill="#020617"/>
        <rect x="155" y="32" width="60" height="6" rx="3" fill="#334155"/>
        <circle cx="185" cy="385" r="12" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <text x="114" y="68" fill="#64748b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">9:41</text>
        <text x="252" y="68" text-anchor="end" fill="#64748b" font-family="ui-sans-serif,system-ui,sans-serif" font-size="12">5G</text>
        <rect x="112" y="86" width="146" height="78" rx="14" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
        <circle cx="136" cy="112" r="15" fill="#2563eb"/>
        <path d="M136 103 C129 103 124 108 124 113 C124 120 136 128 136 128 C136 128 148 120 148 113 C148 108 143 103 136 103 Z" fill="#dbeafe"/>
        <text x="160" y="108" fill="#f8fafc" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13" font-weight="600">FCM Push</text>
        <text x="160" y="128" fill="#cbd5e1" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11">Message received</text>
        <text x="160" y="146" fill="#64748b" font-family="ui-monospace,monospace" font-size="10">now</text>
        <rect x="118" y="178" width="134" height="36" rx="10" fill="#111827"/>
        <text x="130" y="200" fill="#94a3b8" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11">APNs · delivered</text>
        <path d="M10 140 C45 115, 55 185, 88 155" fill="none" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M0 125 C50 95, 55 205, 88 155" fill="none" stroke="#3b82f6" stroke-width="2" opacity=".45" stroke-linecap="round"/>
        <circle cx="10" cy="140" r="10" fill="#2563eb"/>
        <text x="-6" y="118" fill="#93c5fd" font-family="ui-monospace,monospace" font-size="14" font-weight="700">FCM</text>
      </g>`;
    case 'terminal':
      return `<g transform="translate(680,150)">
        <rect x="0" y="0" width="200" height="140" rx="12" fill="#111827" stroke="#f97316" stroke-width="3"/>
        <circle cx="22" cy="22" r="6" fill="#ef4444"/><circle cx="42" cy="22" r="6" fill="#eab308"/><circle cx="62" cy="22" r="6" fill="#22c55e"/>
        <text x="24" y="70" fill="#fb923c" font-family="ui-monospace,monospace" font-size="18">$ flutter build</text>
        <text x="24" y="100" fill="#fca5a5" font-family="ui-monospace,monospace" font-size="16">FAILED ✗</text>
      </g>`;
    case 'api':
      return `<g transform="translate(700,160)">
        <rect x="0" y="20" width="90" height="70" rx="10" fill="#f59e0b" opacity=".5"/>
        <rect x="120" y="20" width="90" height="70" rx="10" fill="#fbbf24" opacity=".35"/>
        <path d="M90 55 H120" stroke="#fde68a" stroke-width="4" stroke-dasharray="6 4"/>
        <text x="45" y="60" text-anchor="middle" fill="#fffbeb" font-family="ui-monospace,monospace" font-size="14">APP</text>
        <text x="165" y="55" text-anchor="middle" fill="#fecaca" font-family="ui-monospace,monospace" font-size="18" font-weight="700">500</text>
        <text x="165" y="75" text-anchor="middle" fill="#fed7aa" font-family="ui-monospace,monospace" font-size="12">ERROR</text>
      </g>`;
    case 'lock':
      return `<g transform="translate(740,150)">
        <rect x="-30" y="50" width="100" height="80" rx="12" fill="#fb923c"/>
        <path d="M-5 50 V25 a25 25 0 0 1 50 0 V50" fill="none" stroke="#fdba74" stroke-width="10"/>
        <circle cx="20" cy="85" r="10" fill="#7c2d12"/>
        <rect x="16" y="90" width="8" height="20" rx="2" fill="#7c2d12"/>
      </g>`;
    case 'server':
      return `<g transform="translate(700,150)">
        <rect x="0" y="10" width="160" height="40" rx="8" fill="#fbbf24" opacity=".7"/>
        <rect x="0" y="60" width="160" height="40" rx="8" fill="#f59e0b" opacity=".7"/>
        <rect x="0" y="110" width="160" height="40" rx="8" fill="#d97706" opacity=".7"/>
        <circle cx="28" cy="30" r="6" fill="#22c55e"/><circle cx="28" cy="80" r="6" fill="#22c55e"/><circle cx="28" cy="130" r="6" fill="#eab308"/>
      </g>`;
    case 'database':
      return `<g transform="translate(740,150)">
        <ellipse cx="40" cy="30" rx="55" ry="22" fill="#fbbf24" opacity=".8"/>
        <rect x="-15" y="30" width="110" height="90" fill="#f59e0b" opacity=".55"/>
        <ellipse cx="40" cy="120" rx="55" ry="22" fill="#d97706" opacity=".8"/>
        <ellipse cx="40" cy="30" rx="55" ry="22" fill="none" stroke="#fde68a" stroke-width="3"/>
      </g>`;
    case 'store':
      return `<g transform="translate(720,140)">
        <rect x="0" y="20" width="90" height="150" rx="14" fill="#38bdf8" opacity=".4" stroke="#7dd3fc" stroke-width="3"/>
        <rect x="12" y="40" width="66" height="40" rx="6" fill="#0c4a6e"/>
        <rect x="12" y="90" width="30" height="30" rx="4" fill="#0284c7"/>
        <rect x="48" y="90" width="30" height="30" rx="4" fill="#0369a1"/>
        <text x="45" y="185" text-anchor="middle" fill="#bae6fd" font-family="ui-monospace,monospace" font-size="14">ASO</text>
      </g>`;
    case 'browser':
      return `<g transform="translate(560,85)">
        <!-- Browser window -->
        <rect x="0" y="0" width="560" height="380" rx="18" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
        <rect x="0" y="0" width="560" height="44" rx="18" fill="#1e293b"/>
        <rect x="0" y="24" width="560" height="20" fill="#1e293b"/>
        <circle cx="24" cy="22" r="5" fill="#475569"/><circle cx="42" cy="22" r="5" fill="#475569"/><circle cx="60" cy="22" r="5" fill="#475569"/>
        <rect x="90" y="12" width="360" height="22" rx="8" fill="#0f172a"/>
        <text x="270" y="27" text-anchor="middle" fill="#64748b" font-family="ui-monospace,monospace" font-size="11">yourapp.com</text>
        <!-- Landing hero -->
        <rect x="20" y="60" width="320" height="300" rx="12" fill="#020617"/>
        <text x="40" y="100" fill="#38bdf8" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2">MOBILE APP</text>
        <text x="40" y="140" fill="#f8fafc" font-family="ui-sans-serif,system-ui,sans-serif" font-size="26" font-weight="700">Ship faster on</text>
        <text x="40" y="172" fill="#f8fafc" font-family="ui-sans-serif,system-ui,sans-serif" font-size="26" font-weight="700">Android &amp; iOS</text>
        <text x="40" y="206" fill="#94a3b8" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Clear headline · problem → solution · store CTAs</text>
        <rect x="40" y="230" width="120" height="36" rx="18" fill="#22d3ee"/>
        <text x="100" y="253" text-anchor="middle" fill="#0f172a" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13" font-weight="700">Get the app</text>
        <rect x="170" y="230" width="120" height="36" rx="18" fill="none" stroke="#334155" stroke-width="1.5"/>
        <text x="230" y="253" text-anchor="middle" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13">Learn more</text>
        <!-- Store badges -->
        <rect x="40" y="286" width="110" height="32" rx="8" fill="#111827" stroke="#334155"/>
        <text x="95" y="306" text-anchor="middle" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11">Google Play</text>
        <rect x="160" y="286" width="110" height="32" rx="8" fill="#111827" stroke="#334155"/>
        <text x="215" y="306" text-anchor="middle" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11">App Store</text>
        <!-- Phone preview on landing -->
        <rect x="370" y="70" width="150" height="290" rx="24" fill="#020617" stroke="#334155" stroke-width="3"/>
        <rect x="382" y="96" width="126" height="230" rx="8" fill="#0c4a6e"/>
        <rect x="400" y="120" width="90" height="10" rx="3" fill="#7dd3fc" opacity=".8"/>
        <rect x="400" y="144" width="70" height="8" rx="3" fill="#38bdf8" opacity=".45"/>
        <rect x="400" y="170" width="90" height="60" rx="8" fill="#0369a1" opacity=".6"/>
        <rect x="400" y="250" width="42" height="42" rx="8" fill="#0284c7" opacity=".5"/>
        <rect x="448" y="250" width="42" height="42" rx="8" fill="#0ea5e9" opacity=".4"/>
        <circle cx="445" cy="345" r="10" fill="#1e293b"/>
      </g>`;
    case 'search':
      return `<g transform="translate(620,95)">
        <rect x="0" y="0" width="500" height="360" rx="20" fill="#111827" stroke="#1e293b" stroke-width="2"/>
        <rect x="0" y="0" width="500" height="52" rx="20" fill="#1e293b"/>
        <rect x="0" y="28" width="500" height="24" fill="#1e293b"/>
        <circle cx="28" cy="26" r="5" fill="#475569"/><circle cx="46" cy="26" r="5" fill="#475569"/><circle cx="64" cy="26" r="5" fill="#475569"/>
        <rect x="24" y="72" width="452" height="44" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
        <circle cx="48" cy="94" r="10" fill="none" stroke="#64748b" stroke-width="2.5"/>
        <line x1="55" y1="101" x2="62" y2="108" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
        <text x="78" y="100" fill="#94a3b8" font-family="ui-sans-serif,system-ui,sans-serif" font-size="16">flutter developer hire</text>
        <rect x="24" y="136" width="452" height="48" rx="10" fill="#0b1220"/>
        <text x="40" y="166" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="15">hire flutter developer</text>
        <text x="420" y="166" text-anchor="end" fill="#34d399" font-family="ui-monospace,monospace" font-size="13">12.4k</text>
        <rect x="24" y="196" width="452" height="48" rx="10" fill="#0b1220"/>
        <text x="40" y="226" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="15">mobile app keyword research</text>
        <text x="420" y="226" text-anchor="end" fill="#38bdf8" font-family="ui-monospace,monospace" font-size="13">8.1k</text>
        <rect x="24" y="256" width="452" height="48" rx="10" fill="#0b1220"/>
        <text x="40" y="286" fill="#e2e8f0" font-family="ui-sans-serif,system-ui,sans-serif" font-size="15">aso google play</text>
        <text x="420" y="286" text-anchor="end" fill="#a78bfa" font-family="ui-monospace,monospace" font-size="13">5.6k</text>
        <rect x="24" y="316" width="140" height="8" rx="4" fill="#22d3ee" opacity=".7"/>
        <rect x="174" y="316" width="90" height="8" rx="4" fill="#38bdf8" opacity=".45"/>
        <rect x="274" y="316" width="60" height="8" rx="4" fill="#6366f1" opacity=".35"/>
      </g>`;
    case 'ai':
      return `<g transform="translate(720,150)">
        <circle cx="50" cy="70" r="50" fill="#8b5cf6" opacity=".45" stroke="#c4b5fd" stroke-width="3"/>
        <circle cx="50" cy="70" r="22" fill="#a78bfa"/>
        <circle cx="20" cy="30" r="10" fill="#ddd6fe"/><circle cx="90" cy="40" r="8" fill="#ddd6fe"/>
        <circle cx="15" cy="100" r="8" fill="#ddd6fe"/><circle cx="95" cy="105" r="10" fill="#ddd6fe"/>
        <line x1="30" y1="40" x2="40" y2="55" stroke="#c4b5fd" stroke-width="2"/>
        <line x1="80" y1="48" x2="65" y2="58" stroke="#c4b5fd" stroke-width="2"/>
      </g>`;
    case 'gauge':
      return `<g transform="translate(720,170)">
        <path d="M0 80 A60 60 0 0 1 120 80" fill="none" stroke="#a78bfa" stroke-width="12"/>
        <path d="M10 80 A50 50 0 0 1 70 35" fill="none" stroke="#c4b5fd" stroke-width="12"/>
        <circle cx="60" cy="80" r="8" fill="#ede9fe"/>
        <line x1="60" y1="80" x2="95" y2="45" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>
        <text x="60" y="115" text-anchor="middle" fill="#e9d5ff" font-family="ui-monospace,monospace" font-size="14">COST</text>
      </g>`;
    case 'shield':
      return `<g transform="translate(740,145)">
        <path d="M40 10 L90 30 V80 C90 110 40 130 40 130 C40 130 -10 110 -10 80 V30 Z" fill="#8b5cf6" opacity=".7" stroke="#c4b5fd" stroke-width="3"/>
        <path d="M25 70 L38 85 L60 50" fill="none" stroke="#ede9fe" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
    case 'checklist':
      return `<g transform="translate(700,145)">
        <rect x="0" y="0" width="150" height="160" rx="12" fill="#059669" opacity=".35" stroke="#34d399" stroke-width="3"/>
        <text x="24" y="40" fill="#a7f3d0" font-family="ui-monospace,monospace" font-size="18">✓ Brief</text>
        <text x="24" y="75" fill="#a7f3d0" font-family="ui-monospace,monospace" font-size="18">✓ Scope</text>
        <text x="24" y="110" fill="#a7f3d0" font-family="ui-monospace,monospace" font-size="18">✓ Budget</text>
        <text x="24" y="145" fill="#6ee7b7" font-family="ui-monospace,monospace" font-size="18">□ Hire</text>
      </g>`;
    case 'cost':
      return `<g transform="translate(730,160)">
        <circle cx="50" cy="60" r="55" fill="#22c55e" opacity=".35" stroke="#86efac" stroke-width="4"/>
        <text x="50" y="72" text-anchor="middle" fill="#dcfce7" font-family="ui-sans-serif,system-ui" font-size="48" font-weight="700">$</text>
      </g>`;
    case 'flutter':
      return `<g transform="translate(720,150)">
        <path d="M90 20 L40 70 L65 70 L20 115 L70 115 L120 65 Z" fill="#22d3ee" opacity=".85"/>
        <path d="M70 115 L95 90 L120 115 Z" fill="#67e8f9" opacity=".9"/>
        <text x="70" y="160" text-anchor="middle" fill="#a5f3fc" font-family="ui-monospace,monospace" font-size="16">Flutter</text>
      </g>`;
    case 'rocket':
      return `<g transform="translate(740,140)">
        <path d="M40 20 C70 40 70 100 40 140 C10 100 10 40 40 20 Z" fill="#60a5fa"/>
        <circle cx="40" cy="70" r="12" fill="#1e3a8a"/>
        <path d="M20 110 L5 150 L40 130 L75 150 L60 110" fill="#f97316"/>
        <rect x="34" y="0" width="12" height="24" rx="4" fill="#93c5fd"/>
      </g>`;
    case 'wrench':
      return `<g transform="translate(740,160) rotate(-25)">
        <rect x="20" y="20" width="18" height="110" rx="6" fill="#fb7185"/>
        <circle cx="29" cy="20" r="22" fill="none" stroke="#fda4af" stroke-width="10"/>
        <rect x="10" y="120" width="38" height="24" rx="6" fill="#fecdd3"/>
      </g>`;
    default:
      return '';
  }
}

function svgFor(slug, meta) {
  const [c1, c2] = meta.bg;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${meta.title}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1050" cy="-40" r="220" fill="#ffffff" opacity=".06"/>
  <circle cx="-40" cy="520" r="180" fill="#ffffff" opacity=".05"/>
  ${artSvg(meta.art)}
  <text x="64" y="90" fill="#34d399" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="22" letter-spacing="4">${meta.label}</text>
  <text x="64" y="520" fill="#ffffff" font-family="ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif" font-size="48" font-weight="700">${escapeXml(meta.title)}</text>
  <text x="64" y="570" fill="#94a3b8" font-family="ui-monospace,monospace" font-size="18">moheebdev.github.io/blog/${slug}</text>
</svg>
`;
}

function escapeXml(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

for (const [slug, meta] of Object.entries(covers)) {
  const file = join(outDir, `${slug}.svg`);
  writeFileSync(file, svgFor(slug, meta));
  console.log('cover', slug);
}

console.log(`Wrote ${Object.keys(covers).length} covers → public/blog-covers/`);
