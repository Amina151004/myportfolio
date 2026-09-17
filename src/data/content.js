export const profile = {
  name: 'Henni Amina',
  role: 'Software Engineer',
  location: 'Algeria',
  blurb:
    "I'm a software engineer based in Algeria, focused on software conception, architecture, and building clean, efficient code for applications people actually enjoy using.",
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amina-henni-3b567427b/' },
    { label: 'GitHub', href: 'https://github.com/Amina151004' },
  ],
}

export const about = {
  heading: 'About me',
  paragraphs: [
    "I'm a software engineer based in Algeria, specializing in software conception, system design, and the development of mobile and cloud-connected applications. I enjoy turning ideas into reliable products by combining clean architecture, scalable backends, and intuitive user experiences.",
    'Outside of academic and freelance work, I build personal projects to explore new technologies, refine my problem-solving skills, and experiment with innovative solutions. From IoT systems to real-time collaboration apps, I enjoy creating software that solves real-world problems.',
  ],
  stats: [
    { value: '3+', label: 'Years coding' },
    { value: '10+', label: 'Projects built' },
    { value: '2', label: 'Major products developed' },
  ],
}
const base = import.meta.env.BASE_URL;
export const projects = [
  {
    id: '01',
    title: 'AquaProtect',
    category: 'IoT & Mobile Application',
    year: '2025',
    description:
      'Designed and developed a portable water quality monitoring system using ESP32, BLE communication, and multiple sensors. Built a cloud-connected backend with Supabase, PostgreSQL, real-time subscriptions, user authentication, and Stripe-powered subscription management.',
    stack: ['ESP32', 'BLE', 'Supabase', 'PostgreSQL', 'Stripe'],
    screenshots: [`${base}projects/aquaprotect-1.png`,
`${base}projects/aquaprotect-2.jpg`,
    ],
    link: '', // optionnel — laisse vide si pas de lien
  },
  {
    id: '02',
    title: 'Hourlink',
    category: 'Mobile App',
    year: '2026',
    description:
      'A cross-platform team collaboration application featuring real-time chat, meeting scheduling, user profiles, and Google Calendar integration. Built with Flutter Clean Architecture, BLoC state management, and Firebase services.',
    stack: ['Flutter', 'BLoC', 'Firebase', 'Google Calendar API'],
    screenshots: [
      `${base}projects/hourlink-1.png`,
      `${base}projects/hourlink-2.png`,
    ],
    link: 'https://github.com/Amina151004/HourLink',
  },
  {
    id: '03',
    title: 'UniPlanr',
    category: 'Full-Stack Web Application',
    year: '2025',
    description:
      'A comprehensive university planning and management platform designed to help students organize their academic life. Developed a modern React frontend and a Laravel backend with RESTful APIs, featuring academic scheduling, task management, deadline tracking, and calendar integration for efficient study planning.',
    stack: ['React', 'Laravel', 'REST API'],
    screenshots: [
      `${base}projects/uniplanr-1.png`,
      `${base}projects/uniplanr-2.png`,
      `${base}projects/uniplanr-3.png`,
    ],
    link: 'https://github.com/Amina151004/UniPlanr',
  },
  { 
    id: '04', 
    title: 'Transformat', 
    category: 'SaaS & Mobile Application', 
    year: '2026', 
    description: 'A ready-to-launch file conversion SaaS with a functional Android application, secure user authentication, Free and Pro subscription plans, backend rate limiting, and a dedicated product landing page. Designed to provide a simple and privacy-focused file conversion experience.', 
    stack: ['Flutter', 'Node.js', 'Supabase', 'Stripe'], 
    screenshots: [ 
      `${base}projects/transformat-1.png`, 
      `${base}projects/transformat-2.png`, 
      `${base}projects/transformat-3.png`], 
    link: 'https://transformat-17.netlify.app/', },
  {
  id: '05',
  title: 'No-Code Website Development',
  category: 'Web Design & No-Code Development',
  year: '2025',
  description:
    'Designed and developed modern, responsive websites using Wix, Webflow, and Framer. Created landing pages, business websites, portfolio sites, and marketing-focused experiences with custom layouts, animations, CMS integration, SEO optimization, and mobile-first design principles. Focused on delivering fast, visually appealing, and user-friendly web solutions without traditional coding requirements.',
  stack: ['Wix', 'Webflow', 'Framer', 'CMS', 'SEO'],
  screenshots: [
    `${base}projects/nocode-1.png`,
    `${base}projects/nocode-2.png`,
    `${base}projects/nocode-3.png`,
  ],
  link: '',
}
]

export const education = [
  {
    id: '01',
    period: '2025 — 2027',
    title: "Master's Degree in Software Engineering",
    place: 'Université Abou Bekr Belkaïd, Tlemcen',
    description:
      'Specializing in software architecture, distributed systems, cloud computing, DevOps, cybersecurity, advanced databases, and software project management.',
  },
  {
    id: '02',
    period: '2022 — 2025',
    title: "Bachelor's Degree in Computer Science",
    place: 'Université Abou Bekr Belkaïd, Tlemcen',
    description:
      'Studied algorithms and data structures, object-oriented programming, operating systems, databases, computer networks, and software engineering principles.',
  },
  {
    id: '03',
    period: '2022',
    title: 'Baccalauréat in Mathematics',
    place: 'Lycée Mofdi Zakaria, Tlemcen',
    description:
      'Completed secondary education with a specialization in Mathematics, developing strong analytical and problem-solving skills.',
  },
]

export const contact = {
  heading: "Let's work together",
  blurb:
    'Whether you need a Flutter mobile app, a full-stack web platform, an IoT solution, or help turning an idea into a scalable product, I’d love to hear about your project.',
  email: 'amina.henni01@gmail.com',
}
