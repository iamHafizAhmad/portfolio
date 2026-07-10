export interface Project {
  type: 'work' | 'self'
  title: string
  description?: string
  imgSrc: string
  url?: string
  repo?: string
  builtWith: string[]
  hidden?: boolean

}

export interface Company {
  name: string
  location?: string
  imgSrc?: string
  startDate?: string
  endDate?: string
  url?: string
  active?: boolean
  hidden?: boolean
  description?: string
  descCard?: string
  items: Experience[]

}

export interface TechStackType {
  name: string
  href?: string

}
export interface Experience {
  title: string
  roleType: 'Fulltime' | 'Part-time' | 'Consultant' | 'Freelance'
  startDate: string
  endDate?: string
  description: string
  active?: boolean
  techStack?: TechStackType[]
  hidden?: boolean
}

export interface Skill {
  name: string
  id: string
  category: "Languages" | "Web Dev" | "AI & Data Science" | "DevOps & Tools" 
  field?: string
  subfield?: string
  description?: string
  imgSrc?: string
  level: 'advanced' | 'familiar' | 'learning'
  hidden?: boolean
  href?: string
  mostUsed?: boolean
}

export let projectsData: Project[] = [
  {
    type: 'work',
    title: 'Tapp Event Solutions',
    description:
      'A full-stack event management platform that streamlines event operations, attendee management, payments, and real-time communication. Built a scalable application with secure authentication, role-based access, live notifications, and cross-platform support for web and desktop users.',
    imgSrc: '/static/images/projects/tapp-event-solutions.png',
    builtWith: [
      'Ruby on Rails',
      'React',
      'Next.js',
      'Electron',
      'PostgreSQL',
      'Tailwind CSS',
      'Devise',
      'JWT',
      'WebSockets',
      'REST API',
      'OAuth',
      'Jest',
      'Cypress'
    ],
  },
  {
    type: 'work',
    title: 'VitaCare Self Billing',
    description:
      'A role-based self-billing and invoice management platform that simplifies invoice creation, VAT calculations, and financial workflows. Developed secure dashboards for suppliers, administrators, and clients with an intuitive interface for efficient billing operations.',
    imgSrc: '/static/images/projects/vitacare-self-billing.webp',
    builtWith: [
      'Ruby on Rails',
      'PostgreSQL',
      'Trestle',
      'Bootstrap',
      'JavaScript',
      'HTML',
      'CSS'
    ],
  },
  {
    type: 'self',
    title: 'EyeOnKiosk Pro',
    description:
      'A cross-platform Electron desktop application for digital signage and kiosk deployments. Developed multi-screen management, kiosk mode, gesture navigation, auto-start, automatic updates, and remote configuration for Windows, macOS, and Linux.',
    imgSrc: '/static/images/projects/eyeonkiosk-pro.png',
    builtWith: [
      'Electron',
      'React',
      'TypeScript',
      'Node.js',
      'Electron Builder',
      'IPC',
      'Auto Updater',
      'Cross-Platform Development'
    ],
  },
  {
  type: 'work',
  title: 'Wegether Travel',
  description:
    'A full-stack travel marketplace connecting travelers with verified local guides. Built cross-platform mobile applications and a web platform with trip planning, bookings, real-time messaging, guide dashboards, and scalable APIs to deliver a seamless travel experience.',
  imgSrc: '/static/images/projects/wegether-travel.png',
  builtWith: [
    'Ruby on Rails',
    'React Native',
    'React',
    'PostgreSQL',
    'REST API',
    'WebSockets',
    'Redux',
    'JavaScript'
  ],
},
{
  type: 'self',
  title: 'SpareTool',
  description:
    'A modern tool-sharing marketplace that enables users to rent and list tools with ease. Developed a responsive platform featuring advanced search, listings, user profiles, and rental workflows for a smooth peer-to-peer sharing experience.',
  imgSrc: '/static/images/projects/sparetool.webp',
  builtWith: [
    'Next.js',
    'React',
    'Tailwind CSS',
    'Banuba API',
    'JavaScript',
    'REST API'
  ],
},
{
  type: 'work',
  title: 'Augersoft',
  description:
    'A complete website redesign delivering innovative solutions for digital transformation. Built with the MERN stack, featuring a dynamic React interface, Node.js server-side operations, and MongoDB data management, presenting technical information accessibly across devices.',
  imgSrc: '/static/images/projects/augersoft.webp',
  builtWith: [
    'React',
    'Node.js',
    'MongoDB',
    'Tailwind CSS',
    'JavaScript',
    'REST API'
  ],
},
{
  type: 'self',
  title: 'EsimPortal',
  description:
    'An eSIM customer portal enabling seamless subscription management and real-time status tracking. Built with React and Ruby on Rails with eSIM Go API integration, allowing customers to subscribe to packages while admins manage packages and monitor visibility.',
  imgSrc: '/static/images/projects/esimportal.webp',
  builtWith: [
    'Ruby on Rails',
    'React',
    'Trestle',
    'PostgreSQL',
    'Bootstrap',
    'eSIM Go API'
  ],
},
{
  type: 'work',
  title: 'RoofFixPro',
  description:
    'A trusted roofing solution powered by a Rails-based CMS. Built an admin panel with drag-and-drop content management and site customization, tailored for roofing businesses to showcase projects and update service offerings seamlessly.',
  imgSrc: '/static/images/projects/rooffixpro.webp',
  builtWith: [
    'Ruby on Rails',
    'Maglev CMS',
    'Trestle',
    'PostgreSQL',
    'Tailwind CSS'
  ],
},
{
  type: 'work',
  title: 'SpiChaser',
  description:
    'A security surveillance system that autonomously identifies suspicious vehicles through a camera network. Combines a Rails backend with a React Native mobile app, enabling manual vehicle monitoring, real-time alerts, and trusted vehicle record management.',
  imgSrc: '/static/images/projects/spichaser.webp',
  builtWith: [
    'Ruby on Rails',
    'React Native',
    'Trestle',
    'PostgreSQL',
    'Tailwind CSS'
  ],
},
{
  type: 'work',
  title: 'NTDC GovPortal',
  description:
    'A government employee portal streamlining official tour request submission, tracking, and management. Built with React and Tailwind CSS with a focus on simplicity, responsiveness, and transparent system accountability.',
  imgSrc: '/static/images/projects/ntdc-govportal.webp',
  builtWith: [
    'React',
    'Tailwind CSS',
    'REST API'
  ],
},
{
  type: 'work',
  title: 'Saleem',
  description:
    'A cross-platform mobile application built with React Native and a Ruby on Rails backend, delivering a smooth mobile experience backed by a secure, scalable API.',
  imgSrc: '/static/images/projects/saleem.png',
  builtWith: [
    'Ruby on Rails',
    'React Native',
    'PostgreSQL',
    'REST API'
  ],
},
{
  type: 'work',
  title: 'Sumbol',
  description:
    'A cross-platform mobile application built with React Native and a Ruby on Rails backend, providing a responsive interface backed by a secure, scalable API.',
  imgSrc: '/static/images/projects/sumbol.png',
  builtWith: [
    'Ruby on Rails',
    'React Native',
    'PostgreSQL',
    'REST API'
  ],
},
{
  type: 'self',
  title: 'EliteInvoices',
  description:
    'A custom Shopify app automating global shipping and invoicing for international merchants and suppliers, with destination-based product pricing, automated bulk order discounts, and instant invoice generation to replace manual supplier billing.',
  imgSrc: '/static/images/projects/eliteinvoices.jpg',
  builtWith: [
    'Ruby on Rails',
    'React',
    'AWS',
    'RSpec',
    'Render',
    'Shopify API'
  ],
},
];

export let experienceData: Company[] = [
  {
    name: 'DevCacoon',
    location: 'Remote',
    description:
      'Software company delivering SaaS, AI, web, desktop, and mobile applications.',
    imgSrc: '/images/companies/devcacoon.png',
    url: 'https://devcacoon.com',
    active: true,
    items: [
      {
        title: 'Senior Full Stack Engineer',
        roleType: 'Fulltime',
        startDate: '2025/02/01',
        description:
          'Leading the architecture and development of scalable SaaS products across web, desktop, mobile, and AI platforms. Designing backend systems, building modern React applications, mentoring developers, integrating LLM-powered features, and collaborating directly with clients to deliver production-ready solutions.',
        techStack: [
          { name: 'Ruby on Rails', href: 'https://rubyonrails.org/' },
          { name: 'React', href: 'https://react.dev/' },
          { name: 'Next.js', href: 'https://nextjs.org/' },
          { name: 'OpenAI', href: 'https://openai.com/' },
          { name: 'LangChain', href: 'https://www.langchain.com/' },
          { name: 'Docker', href: 'https://www.docker.com/' },
          { name: 'PostgreSQL', href: 'https://postgresql.org/' },
        ],
        active: true,
      },
      {
        title: 'React Native Developer',
        roleType: 'Fulltime',
        startDate: '2024/02/01',
        endDate: '2025/02/01',
        description:
          'Developed cross-platform mobile applications using React Native. Built reusable components, integrated REST APIs, implemented authentication, notifications, offline support, and collaborated closely with backend teams to deliver production-ready mobile experiences.',
        techStack: [
          { name: 'React Native', href: 'https://reactnative.dev/' },
          { name: 'React', href: 'https://react.dev/' },
          { name: 'TypeScript', href: 'https://typescriptlang.org/' },
          { name: 'Redux', href: '#' },
          { name: 'REST APIs', href: '#' },
          { name: 'Firebase', href: 'https://firebase.google.com/' },
        ],
      },
      {
        title: 'Backend Developer (Ruby on Rails)',
        roleType: 'Fulltime',
        startDate: '2023/01/01',
        endDate: '2024/02/01',
        description:
          'Developed and maintained scalable Ruby on Rails applications, REST APIs, background jobs, PostgreSQL databases, third-party integrations, authentication systems, payment gateways, and admin dashboards while following best development practices.',
        techStack: [
          { name: 'Ruby on Rails', href: 'https://rubyonrails.org/' },
          { name: 'PostgreSQL', href: 'https://postgresql.org/' },
          { name: 'Redis', href: 'https://redis.io/' },
          { name: 'Sidekiq', href: 'https://sidekiq.org/' },
          { name: 'Stripe', href: 'https://stripe.com/' },
          { name: 'Docker', href: 'https://docker.com/' },
        ],
      },
    ],
  },

  {
    name: 'Upwork',
    location: 'Remote',
    description:
      'Freelance software development for international startups and businesses.',
    imgSrc: '/images/companies/upwork.png',
    url: 'https://www.upwork.com/',
    active: true,
    items: [
      {
        title: 'Full Stack Developer',
        roleType: 'Part-time',
        startDate: '2023/05/01',
        description:
          'Built complete SaaS platforms, AI-powered applications, Shopify apps, CMS solutions, REST APIs, and full-stack web applications using Ruby on Rails, React, React Native, Next.js, and modern AI technologies for clients worldwide.',
        techStack: [
          { name: 'Ruby on Rails', href: 'https://rubyonrails.org/' },
          { name: 'React', href: 'https://react.dev/' },
          { name: 'Next.js', href: 'https://nextjs.org/' },
          { name: 'React Native', href: 'https://reactnative.dev/' },
          { name: 'OpenAI', href: 'https://openai.com/' },
          { name: 'Shopify', href: 'https://shopify.dev/' },
          { name: 'PostgreSQL', href: 'https://postgresql.org/' },
        ],
        active: true,
      },
      {
        title: 'Electron & Node.js Developer',
        roleType: 'Part-time',
        startDate: '2021/05/01',
        endDate: '2023/05/01',
        description:
          'Developed desktop applications using Electron and Node.js, implemented native integrations, file system utilities, background processes, automation tools, and cross-platform desktop solutions for international clients.',
        techStack: [
          { name: 'Electron', href: 'https://electronjs.org/' },
          { name: 'Node.js', href: 'https://nodejs.org/' },
          { name: 'JavaScript', href: '#' },
          { name: 'SQLite', href: '#' },
          { name: 'React', href: 'https://react.dev/' },
        ],
      },
    ],
  },

  {
    name: 'Gain Impact',
    location: 'Remote • Netherlands',
    description:
      'Software company building SaaS applications.',
    imgSrc: '/images/companies/gainimpact.png',
    url: '#',
    active: false,
    items: [
      {
        title: 'Backend Developer (Ruby on Rails)',
        roleType: 'Fulltime',
        startDate: '2023/01/01',
        endDate: '2024/09/01',
        description:
          'Developed scalable backend services, REST APIs, CMS platforms, authentication systems, PostgreSQL database architecture, and business logic for enterprise SaaS applications while collaborating with frontend and mobile teams.',
        techStack: [
          { name: 'Ruby on Rails', href: 'https://rubyonrails.org/' },
          { name: 'PostgreSQL', href: 'https://postgresql.org/' },
          { name: 'Redis', href: 'https://redis.io/' },
          { name: 'REST APIs', href: '#' },
          { name: 'Docker', href: 'https://docker.com/' },
        ],
      },
      {
        title: 'Frontend Developer',
        roleType: 'Fulltime',
        startDate: '2022/01/01',
        endDate: '2023/01/01',
        description:
          'Built responsive user interfaces using React and Tailwind CSS, developed reusable components, integrated REST APIs, implemented CMS interfaces, and collaborated closely with backend engineers to deliver modern web applications.',
        techStack: [
          { name: 'React', href: 'https://react.dev/' },
          { name: 'Tailwind CSS', href: 'https://tailwindcss.com/' },
          { name: 'JavaScript', href: '#' },
          { name: 'TypeScript', href: '#' },
          { name: 'REST APIs', href: '#' },
        ],
      },
    ],
  },

  {
    name: '(NTDC)',
    location: 'Pakistan',
    description:
      'National electricity transmission company.',
    imgSrc: '/images/companies/ntdc.png',
    url: 'https://www.ntdc.com.pk/',
    active: false,
    items: [
      {
        title: 'Frontend Developer Intern',
        roleType: 'Fulltime',
        startDate: '2021/01/01',
        endDate: '2021/04/01',
        description:
          'Developed responsive React interfaces, integrated REST APIs, customized third-party React libraries, created reusable UI components, fixed frontend bugs, and improved overall application usability using modern CSS frameworks.',
        techStack: [
          { name: 'React', href: 'https://react.dev/' },
          { name: 'JavaScript', href: '#' },
          { name: 'HTML', href: '#' },
          { name: 'CSS', href: '#' },
          { name: 'Bootstrap', href: 'https://getbootstrap.com/' },
        ],
      },
    ],
  },
];
export const skillsData: Skill[] = [
  // =====================
  // Languages
  // =====================
  {
    name: 'JavaScript',
    id: 'javascript',
    category: 'Languages',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'TypeScript',
    id: 'typescript',
    category: 'Languages',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Ruby',
    id: 'ruby',
    category: 'Languages',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Python',
    id: 'python',
    category: 'Languages',
    level: 'learning',
    mostUsed: true,
  },

  // =====================
  // Web Development
  // =====================
  {
    name: 'Ruby on Rails',
    id: 'rails',
    category: 'Web Dev',
    field: 'Backend',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'React',
    id: 'react',
    category: 'Web Dev',
    field: 'Frontend',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Next.js',
    id: 'nextjs',
    category: 'Web Dev',
    field: 'Fullstack',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'React Native',
    id: 'reactnative',
    category: 'Web Dev',
    field: 'Frontend',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'ElectronJS',
    id: 'electron',
    category: 'Web Dev',
    field: 'Desktop',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Node.js',
    id: 'nodejs',
    category: 'Web Dev',
    field: 'Backend',
    level: 'advanced',
  },
  {
    name: 'FastAPI',
    id: 'fastapi',
    category: 'Web Dev',
    field: 'Backend',
    level: 'advanced',
  },
  {
    name: 'Prisma',
    id: 'prisma',
    category: 'Web Dev',
    field: 'Backend',
    subfield: 'ORM',
    level: 'learning',
  },
  {
    name: 'PostgreSQL',
    id: 'postgres',
    category: 'Web Dev',
    field: 'Backend',
    subfield: 'Database',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'MongoDB',
    id: 'mongodb',
    category: 'Web Dev',
    field: 'Backend',
    subfield: 'Database',
    level: 'advanced',
  },
  {
    name: 'Redis',
    id: 'redis',
    category: 'Web Dev',
    field: 'Backend',
    subfield: 'Database',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Stripe',
    id: 'stripe',
    category: 'Web Dev',
    field: 'Backend',
    level: 'advanced',
  },
  {
    name: 'Tailwind CSS',
    id: 'tailwind',
    category: 'Web Dev',
    field: 'Frontend',
    subfield: 'Styling',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'HTML',
    id: 'html',
    category: 'Web Dev',
    field: 'Frontend',
    level: 'advanced',
  },
  {
    name: 'CSS',
    id: 'css',
    category: 'Web Dev',
    field: 'Frontend',
    level: 'advanced',
  },
  {
    name: 'Shopify',
    id: 'shopify',
    category: 'Web Dev',
    field: 'CMS',
    level: 'advanced',
  },
  {
    name: 'Sanity',
    id: 'sanity',
    category: 'Web Dev',
    field: 'CMS',
    level: 'advanced',
  },

  // =====================
  // AI
  // =====================
  {
    name: 'OpenAI',
    id: 'openai',
    category: 'AI & Data Science',
    field: 'LLMs',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'LangChain',
    id: 'langchain',
    category: 'AI & Data Science',
    field: 'Frameworks',
    level: 'learning',
    mostUsed: true,
  },
  {
    name: 'Local LLMs',
    id: 'localllms',
    category: 'AI & Data Science',
    field: 'LLMs',
    level: 'advanced',
  },
  {
    name: 'Hugging Face',
    id: 'huggingface',
    category: 'AI & Data Science',
    field: 'LLMs',
    level: 'advanced',
  },
  {
    name: 'Streamlit',
    id: 'streamlit',
    category: 'AI & Data Science',
    field: 'Prototyping',
    level: 'learning',
  },

  // =====================
  // DevOps & Tools
  // =====================
  {
    name: 'Docker',
    id: 'docker',
    category: 'DevOps & Tools',
    field: 'Containers',
    level: 'advanced',
    mostUsed: true,
  },
  {
    name: 'Git',
    id: 'git',
    category: 'DevOps & Tools',
    field: 'Source Control',
    level: 'advanced',
  },
  {
    name: 'GitHub',
    id: 'github',
    category: 'DevOps & Tools',
    field: 'Source Control',
    level: 'advanced',
  },
  {
    name: 'GitHub Actions',
    id: 'githubactions',
    category: 'DevOps & Tools',
    field: 'CI/CD',
    level: 'advanced',
  },
  {
    name: 'Linux',
    id: 'linux',
    category: 'DevOps & Tools',
    field: 'OS',
    level: 'advanced',
  },
  {
    name: 'AWS',
    id: 'aws',
    category: 'DevOps & Tools',
    field: 'Cloud',
    level: 'learning',
  },
  {
    name: 'Vercel',
    id: 'vercel',
    category: 'DevOps & Tools',
    field: 'Deployment',
    level: 'advanced',
  },
]

