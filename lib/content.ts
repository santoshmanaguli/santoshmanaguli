/**
 * Everything written on the site lives in this file.
 *
 * To add an app: copy one block in `apps`, change the words, and put a
 * 1920 x 1200 screenshot in public/apps. The page makes the rest.
 */

export const me = {
  name: 'Santosh Managuli',
  intro:
    'I’m a software engineer in Pune. I build web apps with Vue, React and Node.js, and I’m now learning to build with generative AI.',
  email: 'santoshmanaguli98@gmail.com',
  /** A public link to the CV, or a PDF in the public folder such as '/cv.pdf'. Empty hides the link. */
  resume: '',
  site: 'https://santoshmanaguli.vercel.app',
}

export const links = [
  { name: 'GitHub', url: 'https://github.com/santoshmanaguli' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/santoshmanaguli' },
  { name: 'X', url: 'https://x.com/santoshmanguli' },
  { name: 'Instagram', url: 'https://instagram.com/santoshmanaguli.in' },
]

export type App = {
  id: string
  name: string
  what: string
  how: string
  facts: { figure: string; label: string }[]
  builtWith: string[]
  live: string
  /** Words on the button. Left out, it says "Open" and the name. */
  button?: string
  code: string
  image: string
  imageAlt: string
  /** The colour of the band behind the app. */
  colour: 'plum' | 'paper' | 'turmeric'
}

export const apps: App[] = [
  {
    id: 'jataka',
    name: 'Jataka',
    what: 'A Vedic birth chart calculator. Enter a date, time and town to get the full kundli: charts, dashas, strengths, yogas and the panchanga. Save charts to an account, on any device.',
    how: 'The maths runs on the server with Swiss Ephemeris. AI models can use it too: one list of tools feeds the MCP server, the OpenAPI file and the plain text pages, so they always agree.',
    facts: [
      { figure: '19', label: 'divisional charts, D1 to D60' },
      { figure: '5', label: 'levels of Vimshottari dasha' },
      { figure: 'MCP', label: 'server that AI models can call' },
    ],
    builtWith: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebAssembly', 'MCP'],
    live: 'https://jataka-eight.vercel.app',
    code: 'https://github.com/santoshmanaguli/jataka',
    image: '/apps/jataka.png',
    imageAlt: 'Jataka showing the rashi and navamsha charts for India’s independence, 15 August 1947',
    colour: 'plum',
  },
  {
    id: 'interview-labs',
    name: 'Interview labs',
    what: 'A place to learn algorithms, backend and system design by watching them work. Step through code one line at a time and see what each variable, list and call holds.',
    how: 'It has its own Java and C# interpreters, written for the browser, that record memory after every step. Paste your own code and it runs while you type.',
    facts: [
      { figure: '104', label: 'problems' },
      { figure: '263', label: 'solutions, slowest to best' },
      { figure: '4', label: 'languages: Java, JavaScript, TypeScript, C#' },
    ],
    builtWith: ['JavaScript', 'Web Workers', 'Vercel Functions', 'PostgreSQL'],
    live: 'https://dsa-memory-lab.vercel.app',
    code: 'https://github.com/santoshmanaguli/DSA/tree/dsa-memory-lab',
    image: '/apps/interview-labs.png',
    imageAlt: 'Interview labs stepping through Two Sum II, with the pointers i and j shown under the list',
    colour: 'paper',
  },
  {
    id: 'windows-flow',
    name: 'Windows Flow',
    what: 'A macOS-style dock, menu bar and search for Windows 10 and 11. Icons rise in a wave under the pointer, windows flow in and out of the dock, and Mission Control shows them all at once. Free and open source.',
    how: 'Written in Rust with its own painter, down to the pixels, so there is no browser or framework underneath. It sleeps until something happens, updates itself, and gives the Windows taskbar back even if it is killed.',
    facts: [
      { figure: '1.5 MB', label: 'one file, nothing to install' },
      { figure: '3 ms', label: 'to paint a frame of the dock' },
      { figure: 'GPL', label: 'open source, contributions welcome' },
    ],
    builtWith: ['Rust', 'Win32', 'Desktop Window Manager', 'GitHub Actions'],
    live: 'https://github.com/santoshmanaguli/windows-flow/releases/latest',
    button: 'Download Windows Flow',
    code: 'https://github.com/santoshmanaguli/windows-flow',
    image: '/apps/windows-flow.png',
    imageAlt: 'Windows Flow on a Windows desktop: a glass panel with all programs, above the dock with its icons raised in a wave',
    colour: 'turmeric',
  },
]

export type Job = {
  company: string
  role: string
  dates: string
  summary: string
  points?: string[]
}

/** Newest first. */
export const jobs: Job[] = [
  {
    company: 'Loyal String',
    role: 'Sr. Software Engineer',
    dates: 'Mar 2025 to now',
    summary: 'ERP software, built with React, Node.js and PostgreSQL, plus work on a C# project.',
  },
  {
    company: 'Quess Corp, for Indegene',
    role: 'UI Developer',
    dates: 'Jan to Apr 2025',
    summary: 'Interface work for a healthcare client.',
  },
  {
    company: 'Mobiloitte',
    role: 'Freelance Vue.js developer',
    dates: 'Dec 2024',
    summary: 'The storefront of ushacook.com, with Vue.js and Vuex.',
  },
  {
    company: 'Trinesis Technologies',
    role: 'Software Engineer, then L2',
    dates: 'Feb 2022 to Oct 2024',
    summary: 'Large parts of a Vue app used by several kinds of user.',
    points: [
      'Built the task manager, with reusable components and Vuex for state',
      'Built the first version of the product’s AI assistant on the OpenAI API',
      'Added Stripe and redesigned the payment screens',
      'Made the Highcharts dashboard and a calendar for scheduling',
      'Cut load time with lazy loading and code splitting',
    ],
  },
  {
    company: 'Fluctus Technologies',
    role: 'React intern',
    dates: 'Sep 2021 to Feb 2022',
    summary: 'My first engineering job.',
  },
]

export const education = {
  place: 'Pune University',
  degree: 'Bachelor’s degree, computer science',
  dates: '2016 to 2020',
}

export const skills = [
  { group: 'Frontend', items: ['Vue.js', 'Vuex', 'Vuetify', 'React', 'Redux', 'Next.js', 'Angular', 'TypeScript', 'JavaScript'] },
  { group: 'Backend', items: ['Node.js', 'PostgreSQL', 'REST APIs', 'C#'] },
  { group: 'AI and payments', items: ['OpenAI API', 'MCP', 'Stripe'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Vite', 'Vercel', 'Tailwind CSS', 'SCSS', 'Highcharts'] },
]
