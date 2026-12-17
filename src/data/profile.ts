export const profile = {
  firstName: 'Muhammad',
  lastName: 'Moheeb',
  title: 'Mobile & Backend Team Lead',
  location: 'Florence, Italy',
  availability: 'Open to clients worldwide · hybrid or remote',
  email: 'code.moheeb@gmail.com',
  phone: '+39 371 749 7084',
  whatsapp: 'https://wa.me/393522918929',
  whatsappDisplay: '+39 352 291 8929',
  linkedin: 'https://www.linkedin.com/in/moheebdev/',
  github: 'https://github.com/moheebDev/',
  portfolio: 'https://moheebdev.github.io/',
};

export const stats = [
  { value: '5+', label: 'Years of experience' },
  { value: '30+', label: 'Live apps shipped' },
  { value: '8', label: 'Awards' },
];

export const about = [
  "I'm a Mobile & Backend Team Lead and Flutter developer with over five years of experience in cross-platform mobile app development. I have shipped 30+ production Android and iOS apps to Google Play and the App Store for clients worldwide — hybrid or remote — using Flutter, Dart, Node.js, NestJS, REST APIs and Firebase.",
  'I lead mobile and backend delivery for government and commercial products — including a Government of Sindh programme app — and build AI features, real-time chat and live streaming, maps with live tracking, NFC, payments and full store release support.',
];

export const highlights = [
  'Mobile & Backend Team Lead — Flutter projects for clients worldwide',
  'Cross-platform Android & iOS apps with Flutter and Dart',
  'Government and commercial delivery (incl. Sindh programme app)',
  'AI features, real-time chat/video, maps, NFC and payments',
  'Backend: Node.js, NestJS, REST APIs and Firebase',
  'Google Play & App Store publishing, rejection fixes and maintenance',
];

export type Service = {
  id: string;
  title: string;
  text: string;
};

export const services: Service[] = [
  {
    id: 'mobile',
    title: 'Mobile applications',
    text: 'Complete Android and iOS apps with Flutter and Dart — MVP to production, Play Store and App Store release, for startups and companies worldwide.',
  },
  {
    id: 'website',
    title: 'Complete websites',
    text: 'Professional business websites end to end: structure, responsive UI, contact flows, SEO basics and handoff — portfolio, company and product sites.',
  },
  {
    id: 'custom-web',
    title: 'Custom website development',
    text: 'Tailored web builds when templates are not enough — custom pages, dashboards, booking or catalog flows matched to your brand and process.',
  },
  {
    id: 'pos',
    title: 'POS systems',
    text: 'Point-of-sale and shop systems for retail and services — sales, inventory, orders and staff flows on mobile or web, built for real daily use.',
  },
  {
    id: 'improve',
    title: 'Improve your current system',
    text: 'Upgrade what you already run: fix crashes, speed, UX and store issues; refactor messy code; add features; migrate or stabilize Flutter, web or backend.',
  },
  {
    id: 'professional',
    title: 'Professional delivery',
    text: 'Backend APIs (Node.js, NestJS, Firebase), AI features, payments, push, and ongoing maintenance — hybrid or remote Team Lead support after launch.',
  },
];

export const techStack = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'React Native'] },
  { group: 'Web', items: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'] },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'Dart Frog', 'Flask-RESTful', 'REST APIs'],
  },
  { group: 'Databases', items: ['Firebase', 'MongoDB', 'PostgreSQL', 'Supabase'] },
  { group: 'Tools', items: ['GitHub', 'Jira', 'Notion', 'ClickUp'] },
  { group: 'Design', items: ['Figma', 'Adobe XD'] },
];

export const experience = [
  {
    role: 'Mobile & Backend Team Lead',
    company: 'Arure Technology',
    place: 'Lahore',
    period: 'Nov 2025 - Present',
  },
  {
    role: 'Senior Mobile Application Developer',
    company: 'Arure Technology',
    place: 'Lahore',
    period: 'Sep 2024 - Nov 2025',
  },
  {
    role: 'Flutter Developer',
    company: 'Ignite Solutions',
    place: 'Lahore',
    period: 'May 2023 - Aug 2024',
  },
  {
    role: 'Flutter Developer',
    company: 'Unique Solutions',
    place: 'UAE, Remote',
    period: 'May 2021 - Apr 2023',
  },
];

export const education = [
  {
    degree: 'MSc Software Science and Technology',
    school: 'University of Florence',
    status: 'In progress',
  },
  { degree: 'BS Computer Science', school: '', status: 'Completed' },
];

export const awards = [
  { count: '3x', title: 'Employee of the Month' },
  { count: '4x', title: 'Time to Deliver Project Award' },
  { count: '1x', title: 'Project Delivery Award, Arure Tech' },
];
