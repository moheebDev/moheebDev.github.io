/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <nav className="fixed w-full flex justify-between p-6 bg-gray-900">
        <div className="font-bold text-xl">{"< Moheeb />"}</div>
        <div className="flex gap-6 text-sm text-gray-400">
          {['About', 'Tech', 'Projects', 'Experience', 'Award'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[var(--accent-color)]">{item}</a>
          ))}
        </div>
      </nav>
      <main className="pt-20">
        <section id="hero" className="flex flex-col md:flex-row items-center justify-between py-24 px-4 md:px-20 min-h-[80vh] w-full gap-8 md:gap-0">
          <div className="flex-1 flex flex-col items-start justify-center max-w-2xl">
            <span className="bg-green-400 text-gray-900 px-6 py-2 rounded font-medium mb-8">Software Engineer</span>
            <h1 className="text-6xl md:text-7xl font-light tracking-widest text-white mb-2">Muhammad</h1>
            <h2 className="text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6">Moheeb</h2>
            <div className="flex items-center gap-2 mb-6 animate-pulse">
              <span className="text-green-400 text-xl">▶</span>
              <span className="text-lg text-white">Sr. Flutter Developer</span>
            </div>
            <div className="w-32 border-t border-gray-500 mb-6"></div>
            <div className="flex gap-4 mb-10">
              <a href="https://www.linkedin.com/in/moheebdev/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-green-400 hover:text-gray-900 text-green-400 rounded-full w-12 h-12 flex items-center justify-center text-xl transition"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://github.com/moheebDev/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-green-400 hover:text-gray-900 text-green-400 rounded-full w-12 h-12 flex items-center justify-center text-xl transition"><i className="fab fa-github"></i></a>
              <a href="https://www.facebook.com/jam.muheeb/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-green-400 hover:text-gray-900 text-green-400 rounded-full w-12 h-12 flex items-center justify-center text-xl transition"><i className="fab fa-facebook-f"></i></a>
              <a href="https://instagram.com/moheebjam" target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-green-400 hover:text-gray-900 text-green-400 rounded-full w-12 h-12 flex items-center justify-center text-xl transition"><i className="fab fa-instagram"></i></a>
            </div>
            <a
              href="https://wa.me/923047512743"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 mb-12 text-green-400 font-bold text-lg underline underline-offset-4 tracking-wide inline-block cursor-pointer"
              style={{ pointerEvents: 'auto' }}
            >
              LET'S CHAT!
            </a>
            <div className="flex gap-16 mt-8">
              <div className="flex flex-col items-start">
                <span className="text-2xl text-white font-bold">~6</span>
                <span className="text-gray-400 text-xs uppercase tracking-widest">Years<br/>Experience</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-2xl text-white font-bold">50+</span>
                <span className="text-gray-400 text-xs uppercase tracking-widest">Projects Completed<br/>in 10+ Countries</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-2xl text-white font-bold">~130k</span>
                <span className="text-gray-400 text-xs uppercase tracking-widest">Content<br/>Reach & Views</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center relative min-w-[340px] min-h-[340px]">
            <div className="absolute rounded-full bg-gray-800 opacity-60 w-[420px] h-[420px] z-0"></div>
            <img src={asset('/mohib.jpg')} alt="Muhammad Moheeb profile" className="relative z-10 w-[340px] h-[340px] rounded-full object-cover grayscale shadow-2xl border-4 border-gray-700" />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 bg-green-400 rounded-full z-20"></span>
            <span className="absolute right-8 top-1/2 -translate-y-1/2 w-6 h-6 bg-green-400 rounded-full z-20"></span>
          </div>
        </section>
        <section id="about" className="p-10 grid grid-cols-2 gap-10">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://webandcrafts.com/_next/image?url=https%3A%2F%2Fadmin.wac.co%2Fuploads%2FNode_js_Architecture_A_Comprehensive_Guide_1_af37a73e1e.png&w=4500&q=90"
              alt="Nodejs Logo"
              className="w-[420px] h-[180px] mx-auto object-cover rounded-xl shadow-2xl bg-gray-800 border border-gray-700"
              style={{ background: 'linear-gradient(135deg, #232526 0%, #414345 100%)' }}
            />
            <img
              src="https://t3.ftcdn.net/jpg/05/35/90/38/360_F_535903804_dVZWxUPt9k62tGYPfx8RCfHW0Dzm1mt0.jpg"
              alt="Python Logo"
              className="w-[420px] h-[180px] mx-auto object-cover rounded-xl shadow-2xl bg-gray-800 border border-gray-700"
              style={{ background: 'linear-gradient(135deg, #232526 0%, #414345 100%)' }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png"
              alt="Flutter Logo"
              className="h-44 w-full object-contain rounded-xl shadow-2xl bg-gray-800 border border-gray-700 col-span-2"
              style={{ background: 'linear-gradient(135deg, #232526 0%, #414345 100%)' }}
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold">About Me</h2>
            <h3 className="text-xl font-bold mt-2">Hello! I'm Muhammad Moheeb</h3>
            <p className="text-gray-400 mt-4 leading-relaxed">
              I am a passionate software engineer specializing in Flutter app development. I enjoy creating smooth, user-friendly mobile apps and robust, scalable systems. My expertise includes designing, integrating APIs, managing databases, and ensuring seamless interoperability. I collaborate effectively with clients and teams, consistently delivering solutions that exceed expectations. Driven by a commitment to leveraging technology for good, I aim to develop solutions that benefit both users and organizations.
            </p>
            <a href="mailto:moheebjam48@gmail.com" className="inline-block mt-6 border border-[var(--accent-color)] text-[var(--accent-color)] px-6 py-2 rounded-sm font-medium hover:bg-[var(--accent-color)] hover:text-black transition">
              Contact Me
            </a>
          </div>
        </section>
        <section id="tech" className="py-16 px-4 md:px-20 bg-gray-900 flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-xl w-full md:pr-16">
            <h2 className="text-3xl font-bold mb-2 text-[var(--accent-color)]">Tech Stack</h2>
            <p className="text-gray-200 mb-8">Change is inevitable, so I keep on exploring new technology, learn it in a minimal possible way and then build something out of it to see how well I did :)</p>
            <div className="space-y-6">
              <div>
                <div className="text-gray-400 text-sm mb-2">Mobile development</div>
                <div className="flex gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-flutter"></i>Flutter</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-dart"></i>Dart</span>
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-2">Web development</div>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-html5"></i>HTML 5</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-css3-alt"></i>CSS 3</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-bootstrap"></i>Bootstrap</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-js"></i>Javascript</span>
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-2">Server side</div>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Flask Restful</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-node-js"></i>Node.js</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Express.js</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">REST APIs</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Dart Frog</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">NestJS</span>
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-2">Databases</div>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Firebase</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">MongoDB</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Postgres SQL</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Supabase</span>
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-2">Version controlling & management</div>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium"><i className="fab fa-github"></i>GitHub</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Jira</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Notion</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">ClickUp</span>
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-2">UI/UX Design</div>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Figma</span>
                  <span className="flex items-center gap-2 border border-green-400 text-green-400 px-4 py-2 rounded-md font-medium">Adobe XD</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:flex flex-1 justify-end items-center pl-8">
            {/* Illustration placeholder: Add SVG or image here if desired */}
            <img src={asset('/stack.svg')} alt="Tech Stack Illustration" className="w-[420px] max-w-full" />
          </div>
        </section>
        <section id="projects" className="p-10">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Unique Live */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[320px]">
              <img src={asset('/uniq_live.jpeg')} alt="Unique Live App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Unique Live</h3>
              <p className="text-gray-400 mb-2">A live streaming platform for unique experiences and real-time engagement. Connect, broadcast, and interact with your audience instantly.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.unique.uniquelive&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
              </div>
            </div>
            {/* ONE | ون */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[320px]">
              <img src={asset('/one_app.png')} alt="ONE | ون App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">ONE | ون</h3>
              <p className="text-gray-400 mb-2">All-in-one lifestyle app for shopping, booking services, ordering food and groceries, and tracking orders live. Enjoy secure payments, personalized recommendations, and seamless convenience across multiple cities.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.oneapp.consumer&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
              </div>
            </div>
            {/* ONE Biz */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/one_biz.png')} alt="One Biz App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">ONE Biz | ون بز</h3>
              <p className="text-gray-400 mb-2">All-in-one business platform for selling products, services, bookings, and tickets. Real-time order notifications, inventory management, and customer promotions. Designed for seamless business operations and instant updates.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.oneapp.manager&pcampaignid=web_share&pli=1" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/one-biz-%D9%88%D9%86-%D8%A8%D8%B2/id1611895396" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Inlinker */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/inlinker.jpg')} alt="Inlinker App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Inlinker</h3>
              <p className="text-gray-400 mb-2">InLinker connects brands with content creators and influencers. Discover the right creators for your campaigns, search with AI, direct message without middlemen, post jobs, and pay securely with smooth delivery. Collaboration made faster, safer, and more effective.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.arure.inlinker&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/inlinker/id6757296583" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Evoke AI */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min_h-[420px]">
              <img src={asset('/evokeAi.png')} alt="Evoke AI App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Evoke AI: AI Photo & PDF Tools</h3>
              <p className="text-gray-400 mb-2">A powerful app for AI-driven photo editing and PDF tools. Remove backgrounds, enhance images, and manage documents with advanced AI features. Fast, secure, and easy to use for all your creative and productivity needs.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.bgremover.tools&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/evoke-ai-ai-photo-pdf-tools/id6751753667" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Skylink TV */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/skylink.webp')} alt="Skylink TV App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Skylink TV</h3>
              <p className="text-gray-400 mb-2">Access full channel lineup via IPTV on a modern platform, exclusively for verified Skylink users.</p>
              <p className="text-gray-400 mb-2">Skylink TV delivers next-generation IPTV streaming exclusively for Skylink customers, offering access to all channels seamlessly.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.skylink5.sdsiptv&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
              </div>
            </div>
            {/* DapUp */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/dapup.png')} alt="DapUp App" className="rounded mb-4 shadow-lg w-full aspect-video object-cover" />
              <h3 className="text-xl font-bold mb-2">DapUp</h3>
              <p className="text-gray-400 mb-2">Location-based social app to discover mutual contacts, chat one-to-one or in groups, and see who’s around you. Features real-time maps, moments, and secure messaging for instant connections.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.arure.dapup&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/dapup/id6745735586" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Insaf App */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/insaff.webp')} alt="Insaf App" className="rounded mb-4 shadow-lg w-full aspect-video object-cover" />
              <h3 className="text-xl font-bold mb-2">Insaf App</h3>
              <p className="text-gray-400 mb-2">A legal services platform to find lawyers, track cases, share documents securely, and communicate via encrypted messaging. Manage payments, appointments, and access legal help easily and securely—all in one app.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.dukoSolutions.insafApp&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/insaf/id6737982796" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* SheDrives */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/shedrives.png')} alt="SheDrives App" className="rounded mb-4 shadow-lg w-full aspect-video object-cover" />
              <h3 className="text-xl font-bold mb-2">SheDrives</h3>
              <p className="text-gray-400 mb-2">A women-only ride-sharing platform focused on safety, trust, and empowerment. Features verified drivers, real-time tracking with SOS, transparent pricing, ratings, and 24/7 support for secure, private rides.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.mtech.sdrives&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/shedrives/id6670424505" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Coaches Login for BMLC */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/bemylife.webp')} alt="Coaches Login for BMLC App" className="rounded mb-4 shadow-lg w-full aspect-video object-cover" />
              <h3 className="text-xl font-bold mb-2">Coaches Login for BMLC</h3>
              <p className="text-gray-400 mb-2">Set custom rates, manage appointments, engage clients 1-on-1, track earnings, and build personalized profiles to grow your coaching practice.</p>
              <p className="text-gray-400 mb-2">A dedicated platform for certified life coaches to connect, schedule, and guide clients via secure chat and voice calls with flexible pricing.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.bemylifecoach.coach&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/coaches-login-for-bmlc/id6745228185" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Be My Life Coach */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/bemylife.webp')} alt="Be My Life Coach App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Be My Life Coach</h3>
              <p className="text-gray-400 mb-2">Browse verified coaches by specialty and availability, connect instantly or schedule sessions, pay as you go, and enjoy private, flexible coaching anytime.</p>
              <p className="text-gray-400 mb-2">Be My Life Coach connects you instantly with certified life coaches via secure voice calls or messaging—no waitlists, no subscriptions, just on-demand support.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.bemylifecoach.userapp&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
                <a href="https://apps.apple.com/pk/app/be-my-life-coach/id6745228247" target="_blank" rel="noopener noreferrer" className="underline text-green-400">App Store</a>
              </div>
            </div>
            {/* Skylink TV */}
            <div className="border border-gray-700 p-6 rounded-sm bg-gray-800 flex flex-col justify-between min-h-[420px]">
              <img src={asset('/skylink.webp')} alt="Skylink TV App" className="rounded mb-4 shadow-lg w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">Skylink TV</h3>
              <p className="text-gray-400 mb-2">Access full channel lineup via IPTV on a modern platform, exclusively for verified Skylink users.</p>
              <p className="text-gray-400 mb-2">Skylink TV delivers next-generation IPTV streaming exclusively for Skylink customers, offering access to all channels seamlessly.</p>
              <div className="flex gap-2 mt-2 mt-auto">
                <a href="https://play.google.com/store/apps/details?id=com.skylink5.sdsiptv&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="underline text-green-400">Play Store</a>
              </div>
            </div>
          </div>
        </section>
        <section id="experience" className="p-10 bg-gray-900">
          <h2 className="text-3xl font-bold mb-6">Experience</h2>
          <div className="space-y-6">
            <div className="border-l-2 border-[var(--accent-color)] pl-4">
              <h3 className="text-xl font-bold">Software Engineer | Senior Flutter Developer at Arure Technology Lahore</h3>
              <p className="text-gray-400">Sep 2024 - Present</p>
            </div>
            <div className="border-l-2 border-[var(--accent-color)] pl-4">
              <h3 className="text-xl font-bold">Software Engineer | Flutter Developer at Ignite Solutions Lahore</h3>
              <p className="text-gray-400">May 2023 - Aug 2024</p>
            </div>
            <div className="border-l-2 border-[var(--accent-color)] pl-4">
              <h3 className="text-xl font-bold">Software Engineer | Flutter Developer at Unique Solutions UAE (Remote)</h3>
              <p className="text-gray-400">May 2021 - April 2023</p>
            </div>
          </div>
        </section>
        <section id="award" className="p-10">
          <h2 className="text-3xl font-bold mb-6">Awards</h2>
          <ul className="text-gray-400 list-disc pl-6 space-y-3">
            <li>3x Employee of the Month</li>
            <li>4x Time to Deliver Project Award</li>
            <li>Project Delivery Award received from Arure Tech</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
          
