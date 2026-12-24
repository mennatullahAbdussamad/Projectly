const CATEGORIES = [
  { name: 'Web Development', icon: 'code', tone: 'secondary', count: 342, desc: 'Full-stack web apps, interactive portfolios, developer tools, and modern frontend experiments.' },
  { name: 'UI/UX Design', icon: 'design_services', tone: 'tertiary', count: 289, desc: 'Design systems, interactive prototypes, product redesigns, and user research case studies.' },
  { name: 'Mobile Applications', icon: 'smartphone', tone: 'secondary', count: 176, desc: 'Native iOS and Android apps, cross-platform utilities, and thoughtful mobile interactions.' },
  { name: 'Data Analytics', icon: 'monitoring', tone: 'tertiary', count: 124, desc: 'Interactive dashboards, data storytelling, business intelligence tools, and visual reports.' },
  { name: 'Graphic Design', icon: 'palette', tone: 'tertiary', count: 215, desc: 'Brand identities, editorial layouts, custom typography, packaging, and poster art.' },
  { name: 'AI & Machine Learning', icon: 'psychology', tone: 'secondary', count: 158, desc: 'Creative AI workspaces, intelligent assistants, model playgrounds, and generative tools.' },
  { name: 'E-commerce', icon: 'shopping_bag', tone: 'tertiary', count: 98, desc: 'Modern digital storefronts, boutique brand shops, and streamlined checkout flows.' },
  { name: 'Other Creative Projects', icon: 'lightbulb', tone: 'secondary', count: 78, desc: 'Web audio instruments, hardware-software hybrids, interactive zines, and 3D art.' }
];

const projects = [
  {
    id: 'lumina', title: 'Lumina Design System', category: 'UI/UX Design',
    short: 'Multi-brand Figma and Tailwind token architecture for editorial web products.',
    desc: 'Lumina is a modular design system built for creative studios and editorial SaaS products. It unifies Figma design tokens with a zero-runtime Tailwind CSS configuration, ensuring every button, card, and typographic scale remains consistent.',
    creator: 'Maya Lin', handle: '@mayalin',
    image: '../images/c.jpeg',
    tech: ['Figma', 'Tailwind CSS', 'HTML5', 'Vanilla JS', 'Design Tokens'],
    url: 'https://example.com', github: 'https://github.com', likes: 284, liked: false, saved: false, date: '2026-12-12', featured: true
  },
  {
    id: 'veloce', title: 'Veloce AI Workspace', category: 'AI & Machine Learning',
    short: 'Visual prompt canvas and model evaluation suite for collaborative product teams.',
    desc: 'Veloce gives AI product teams a shared spatial canvas to chain prompts, compare model outputs side by side, and export production-ready evaluation suites.',
    creator: 'Marcus Vance', handle: '@mvance',
     image: '../images/b.jpeg',
    tech: ['TypeScript', 'WebGL', 'Python', 'FastAPI'],
    url: 'https://example.com', github: 'https://github.com', likes: 248, liked: false, saved: true, date: '2026-12-14', featured: true
  },
  {
    id: 'kinetix', title: 'Kinetix Habit Tracker', category: 'Mobile Applications',
    short: 'Calm iOS wellness companion with tactile daily streaks and mindful reminders.',
    desc: 'Designed to reduce notification fatigue, Kinetix uses gentle haptic feedback and soft pastel progress rings to help users build sustainable daily routines.',
    creator: 'Maya Lin', handle: '@mayalin',
    image: '../images/f.jpeg',
    tech: ['SwiftUI', 'CoreHaptics', 'Figma'],
    url: 'https://example.com', github: '', likes: 196, liked: false, saved: false, date: '2026-12-10', featured: false
  },
  {
    id: 'pulse', title: 'Pulse Revenue Analytics', category: 'Data Analytics',
    short: 'Real-time cohort retention and SaaS revenue forecasting with zero-config charts.',
    desc: 'Pulse connects directly to Stripe and Postgres to render crisp, boardroom-ready MRR, churn, and cohort retention visualizations in seconds.',
    creator: 'Marcus Vance', handle: '@mvance',
    image: '../images/a.jpeg',
    tech: ['D3.js', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://example.com', github: 'https://github.com', likes: 194, liked: false, saved: false, date: '2026-12-08', featured: true
  },
  {
    id: 'atelier', title: 'Atelier Solis Identity', category: 'Graphic Design',
    short: 'Bespoke stationery, tactile packaging, and editorial typography system for Solis.',
    desc: 'A complete visual identity for an independent botanical studio, combining blind-embossed cotton paper stocks with a bespoke geometric display wordmark.',
    creator: 'Clara Moreau', handle: '@claramoreau',
    image: '../images/d.jpeg',
    tech: ['Illustrator', 'InDesign', 'Print Craft'],
    url: 'https://example.com', github: '', likes: 221, liked: false, saved: false, date: '2026-12-06', featured: false
  },
  {
    id: 'nordic', title: 'Kanso Ceramics Studio', category: 'E-commerce',
    short: 'Editorial storefront with tactile glaze previews and fast single-page checkout.',
    desc: 'Kanso pairs high-resolution ceramic photography with an ultra-fast single-page cart and custom glaze comparison tool.',
    creator: 'Elena Rostova', handle: '@elenarostova',
    image: '../images/g.jpeg',
    tech: ['HTML5', 'CSS Grid', 'Shopify Storefront API'],
    url: 'https://example.com', github: '', likes: 312, liked: false, saved: true, date: '2026-12-04', featured: true
  },
  {
    id: 'echosynth', title: 'EchoSynth Web Studio', category: 'Other Creative Projects',
    short: 'Browser-based polyphonic synthesizer powered by the Web Audio API.',
    desc: 'Playable directly in the browser with MIDI keyboard support, real-time oscilloscope visuals, and shareable patch presets.',
    creator: 'Jonas Lindqvist', handle: '@jonaslind',
    image: '../images/h.jpeg',
    tech: ['Web Audio API', 'Canvas 2D', 'Vanilla JS'],
    url: 'https://example.com', github: 'https://github.com', likes: 165, liked: false, saved: false, date: '2026-12-02', featured: false
  },
  {
    id: 'forma', title: 'Forma Architectural Monograph', category: 'Web Development',
    short: 'Interactive spatial archive with blueprint overlays and typographic essays.',
    desc: 'Project of the Week winner: Forma documents mid-century civic architecture through interactive floorplans, archival photography, and longform essays.',
    creator: 'Marcus Vance', handle: '@mvance',
    image: '../images/e.jpeg',
    tech: ['Three.js', 'Tailwind CSS', 'Vanilla JS'],
    url: 'https://example.com', github: 'https://github.com', likes: 389, liked: false, saved: false, date: '2026-12-15', featured: false
  }
];

const sampleCovers = ['c', 'b', 'f', 'a', 'd', 'e'].map(n => `../images/${n}.jpeg`);

const ICONS = { code: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></svg>', design_services: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>', smartphone: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>', monitoring: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>', palette: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" /><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" /></svg>', psychology: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" /><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" /><path d="M17.599 6.5a3 3 0 0 0 .399-1.375" /><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" /><path d="M3.477 10.896a4 4 0 0 1 .585-.396" /><path d="M19.938 10.5a4 4 0 0 1 .585.396" /><path d="M6 18a4 4 0 0 1-1.967-.516" /><path d="M19.967 17.484A4 4 0 0 1 18 18" /></svg>', shopping_bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>', lightbulb: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></svg>' };
CATEGORIES.forEach(c => c.icon = ICONS[c.icon]);
const STORAGE_KEY = 'projectly_user_projects';

function getSavedProjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

function getProjects() {
  const liked = readStore(likedKey(), []);
  return [...getSavedProjects().reverse(), ...projects].map(p => {
    const email = p.owner && p.owner !== 'guest' ? p.owner
      : p.handle === DEMO_ACCOUNT.handle ? DEMO_ACCOUNT.email : null;
    const account = email && findAccount(email);
    const creator = account ? account.name : p.creator;
    return {
      ...p, creator,
      avatar: account ? avatarFor(account) : initialsAvatar(creator),
      likes: p.likes + (liked.includes(p.id) ? 1 : 0)
    };
  });
}

function addProject(newProject) {
  const saved = getSavedProjects();
  saved.push(newProject);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

function countInCategory(categoryName) {
  return getProjects().filter(p => p.category === categoryName).length;
}

const USER_KEY = 'projectly_user';
const LIKED_KEY = 'projectly_liked';
const SAVED_KEY = 'projectly_saved';

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (err) { return fallback; }
}
function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function toggleInStore(key, id) {
  const list = readStore(key, key === SAVED_KEY ? DEFAULT_SAVED : []);
  const added = !list.includes(id);
  writeStore(key, added ? [...list, id] : list.filter(x => x !== id));
  return added;
}

const DEFAULT_SAVED = projects.filter(p => p.saved).map(p => p.id);

const ACCOUNTS_KEY = 'projectly_accounts';
function initialsAvatar(name) {
  const initials = String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => Array.from(w)[0]).join('').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7256D8"/><text x="20" y="26" text-anchor="middle" font-family="sans-serif" font-size="16" fill="white">${initials.replace(/[<>&]/g, '')}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
function avatarFor(account) {
  const photo = account.avatar || '';
  return photo.startsWith('data:image/jpeg') ? photo : initialsAvatar(account.name);
}
const DEMO_ACCOUNT = {
  name: 'Maya Lin', email: 'maya@projectly.design', handle: '@mayalin',
  bio: 'Product designer and design systems architect in San Francisco. Crafting calm, accessible interfaces and open-source UI kits.'
};

function findAccount(email) {
  const found = readStore(ACCOUNTS_KEY, []).find(a => a.email === email);
  return found || (email === DEMO_ACCOUNT.email ? DEMO_ACCOUNT : null);
}
function saveAccount(account) {
  const others = readStore(ACCOUNTS_KEY, []).filter(a => a.email !== account.email);
  writeStore(ACCOUNTS_KEY, [...others, account]);
}
function getUser() {
  const session = readStore(USER_KEY, null);
  return session ? findAccount(session.email) : null;
}
function savedKey() {
  const user = getUser();
  return user && user.email !== DEMO_ACCOUNT.email ? `${SAVED_KEY}:${user.email}` : SAVED_KEY;
}
function likedKey() {
  const user = getUser();
  return user && user.email !== DEMO_ACCOUNT.email ? `${LIKED_KEY}:${user.email}` : LIKED_KEY;
}
function savedIds() {
  return readStore(savedKey(), savedKey() === SAVED_KEY ? DEFAULT_SAVED : []);
}
