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
    imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/6.webp',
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
    imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/9.webp',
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
    imgSrc: 'https://upwork-usw2-prod-agora-file-storage.s3.us-west-2.amazonaws.com/profile/portfolio/thumbnail/1c019d95a0d291bf9caff33773cba357?response-content-disposition=inline%3B%20filename%3D%22image_original%22%3B%20filename%2A%3Dutf-8%27%27image_original&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIBTnFPZp%2B1ChPPvbngQWo25of50A89J%2FNcxIHljcAU2FAiAweoIJTnJf%2B2olUkusNTN8RG80Hj3v73VEih2wkCLGYSqbBQic%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDczOTkzOTE3MzgxOSIMTxO7iu%2FMLA7aOwmmKu8EaGs5rMnYnNCAsmJssYbLIih5NwsR46KBKZWlfVSusgIelCPOJKN1QrMABBiX7Edsnr1vdhTVPVYqWMK9nG%2FQ6NdTIWlkf0ij2IMw8Hu3%2Fa8LRfYuh6QMTOmhzzur941%2B9QIDcDm4kRRifi1c4Cw1%2BfUhMFDrixDJVLSVCFLoSmnbF9wSp0QlU1XcRbBYKmr8U4sKIzyqHvpDg5S8XPFz0jop5S8aMVXSNW%2BO6ZElDqUmmfNQd1dM7Vt3XtlncqO%2BdFijjIqYZabdtAWVMlsh8m14eQxGz%2BJPujsoq1bxg9kIp65Y1pO9YSjLcnn4L7fAQFohL%2B1ySyqTnY%2FyS9Tuwjr1NeuqicZWzzqDZCbsck4pFbwBj8RD9ByDHGMleSu45wg09gxa4l3DE6BuhFt%2FibDg3r12BVAgzgp0QvzBJ2o%2FLId1l8PsKP5D5wkkfgQEcVBBtPL0Ln6QUqyfT9f5pw1aLRb6H6xw0tpcZ%2B3cZNiHGJtBHfsTF7RLqWIwVuD%2B62sUmqbX%2B7%2FZi0xHb2rAyWj0dAOsd%2Bx4yLJ5X9HysPQh5VFePizUNB1x0uCqo9hRKE4xk%2B10pox2kn9CyUWxakh%2B8sJlHG4Kdj5RfrZ%2BLq8kreO5uUdDAgGynbWMW0Vo%2BEy9vQgztDs7FLPWkQ8eNhj8gWw1cB90ydklAk2jfi%2FS0pTZBICWm3xSfxqrFimh4lPZSXlPdGCU37QKApgWl8pnG3qp2TFH0HbTn4eXmM4T42v4ccxKRPXyL3TaWe0BCW2mWjY971sUPYTinCbK5kCOIMBmXiThmsfdPVfqFv3adnYv2V%2FrZ%2Ftt2QYTG9Yw3%2Fi90gY6mgGpvm0Ug%2Fjd%2BBcXYBG%2BHlJC07%2BXmSbDHNIkOFmr%2Fsh1wEPXEonOQgpsLZShbkwWtGMVfymI7eBfDAIoeIfKvy16v2873hrxDwnYyOqEZLEMJhIYX22I23Qa7UZ%2FT3N4rby9Y9c51bq5SFVsZw4uxhukfuy%2BP%2FTrZ%2B%2BcoCMeOM5BUkYE0qtQFeWy6QdAOwb7NIMSrGpxy%2Fa3Fl4i&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20260709T113850Z&X-Amz-SignedHeaders=host&X-Amz-Expires=1799&X-Amz-Credential=ASIA2YR6PYW5XIPR4SH7%2F20260709%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Signature=c92559b58dab07afa7354221707af81d66b424834b1162a3edb4e7d8947d984b',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/10.webp',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/2.webp',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/5.webp',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/13.webp',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/7.webp',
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
  imgSrc: 'https://vercel-portfolio-git-main-muhammad-rafehs-projects.vercel.app/img/11.webp',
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
  imgSrc: 'https://upwork-usw2-prod-agora-file-storage.s3.us-west-2.amazonaws.com/profile/portfolio/thumbnail/cc3dd67be2c280e4bf4ccfb674fa72c9?response-content-disposition=inline%3B%20filename%3D%22image_original%22%3B%20filename%2A%3Dutf-8%27%27image_original&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIHzC1ujsg21fOREQbcLFmAkitLrJ5tHzSLUjbl6rwAyPAiEA9Q9ZEwdw%2FM4tQwMBrrVxK759XskMMOlXp51lyWzyUhIqmwUInP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw3Mzk5MzkxNzM4MTkiDCLLiX4BnKKK6QsDySrvBMEO2BPPoxWVas8D3h9DcuRz42dEJ%2Bv8jYyxmp5IXSZo9lLIt%2BPCe0wp5OyvSunRYwOgdv31%2Fb%2FsYA6U%2BhDqgXfSwqNeSQ0w%2F8WgaJhK3UrTQVVyrPEz0%2FbdveLwha7r%2BeMTEMkRl4p3lgehXhy2fGWDKxa4aRqBWpa7pA9Tg295mX2d4kgaeTg%2Bf%2B0i3QVt3mYKqGq7Jl0qN%2B0C4sFftP8378gA2QmhVG%2FsSqqzWz%2FtR2MysUvaabP1oPWTeD1l9NSjjV9DRohozYevTlNhnJG24Ap9uv%2FjbTZ8PA8Oic83ws4%2BMX%2BLBJ3Su2tAPSMZrFXp0fkq4%2FSUWqlUzhzDjIvCZEQY%2FDm6EP7nRCAuy4WFHkJSOcWNGR%2BniqErqk6UdB6T%2FU7ulpW%2F%2Fy5OGRSbFc2hKHXzZqcasrpHVcwBolMtYJ2IXzwmEaQHbHOCpOIiywQtPdtLpSu32jaDyp9Hlgzp0a76HFZLlWayTkY%2Bb1ZYM3sbsbuNRtYBnYk2bZWKtG3senTxRf4myT%2ByMfqWUyOWGwCd4rmqkeS9XaHpDBlaWA60XvBbwVARmejjrEfAqAKLSOcTANwPPYqfnNH56t23kbcJDFSmN783Zon8w1AdM5tDv1K4VX25qe%2Bb%2FanjuS%2BJEqhOuBTVBcVTEct0LAppSSORH46q%2F%2BfmW9eKtXwfzPT%2BCkqW2Z7bvNbo1057JLdOjdFgV9RiR7CoS3NdujIDp08NKor7i9bnZYWVMoXmQwLEMsaceUfUP3Lbk6irnFl56rGBXJxWMWU1NCF1GCazqKUAUcTzw5if7E7seMtnfPRJKxK5Us4WU4kxFXrtMJyCvtIGOpkBA85LEctVw1O6hzDZ8385anfpV%2FcsPgK4%2FI12W04fgCrcN2zs1UZ%2BLNB%2FZShLCh49WvgSHXK3MrUsHdWGUd%2BwEuMKCSmnE1naO8kG5rsyoF6RMhoTNkxUC3TlQJAr0%2FtHJKyjW3Ac%2FrE3jLyQJpEWtRDsBV7EWYRwWzbMv6o12JhB%2B%2FvlibYDkxf6MVmseu6OdIL941eLAA0r&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20260709T114207Z&X-Amz-SignedHeaders=host&X-Amz-Expires=1799&X-Amz-Credential=ASIA2YR6PYW5UNUMKJT7%2F20260709%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Signature=96b0ee989890d18d29617e7faf1a33bef7ca93e81c4cfa9c25a592a1fd36b98a',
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
  imgSrc: 'https://upwork-usw2-prod-agora-file-storage.s3.us-west-2.amazonaws.com/profile/portfolio/thumbnail/1c25c1e9f1fd82e2b32afa76b78ae498?response-content-disposition=inline%3B%20filename%3D%22image_original%22%3B%20filename%2A%3Dutf-8%27%27image_original&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENP%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJGMEQCIBTnFPZp%2B1ChPPvbngQWo25of50A89J%2FNcxIHljcAU2FAiAweoIJTnJf%2B2olUkusNTN8RG80Hj3v73VEih2wkCLGYSqbBQic%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8BEAAaDDczOTkzOTE3MzgxOSIMTxO7iu%2FMLA7aOwmmKu8EaGs5rMnYnNCAsmJssYbLIih5NwsR46KBKZWlfVSusgIelCPOJKN1QrMABBiX7Edsnr1vdhTVPVYqWMK9nG%2FQ6NdTIWlkf0ij2IMw8Hu3%2Fa8LRfYuh6QMTOmhzzur941%2B9QIDcDm4kRRifi1c4Cw1%2BfUhMFDrixDJVLSVCFLoSmnbF9wSp0QlU1XcRbBYKmr8U4sKIzyqHvpDg5S8XPFz0jop5S8aMVXSNW%2BO6ZElDqUmmfNQd1dM7Vt3XtlncqO%2BdFijjIqYZabdtAWVMlsh8m14eQxGz%2BJPujsoq1bxg9kIp65Y1pO9YSjLcnn4L7fAQFohL%2B1ySyqTnY%2FyS9Tuwjr1NeuqicZWzzqDZCbsck4pFbwBj8RD9ByDHGMleSu45wg09gxa4l3DE6BuhFt%2FibDg3r12BVAgzgp0QvzBJ2o%2FLId1l8PsKP5D5wkkfgQEcVBBtPL0Ln6QUqyfT9f5pw1aLRb6H6xw0tpcZ%2B3cZNiHGJtBHfsTF7RLqWIwVuD%2B62sUmqbX%2B7%2FZi0xHb2rAyWj0dAOsd%2Bx4yLJ5X9HysPQh5VFePizUNB1x0uCqo9hRKE4xk%2B10pox2kn9CyUWxakh%2B8sJlHG4Kdj5RfrZ%2BLq8kreO5uUdDAgGynbWMW0Vo%2BEy9vQgztDs7FLPWkQ8eNhj8gWw1cB90ydklAk2jfi%2FS0pTZBICWm3xSfxqrFimh4lPZSXlPdGCU37QKApgWl8pnG3qp2TFH0HbTn4eXmM4T42v4ccxKRPXyL3TaWe0BCW2mWjY971sUPYTinCbK5kCOIMBmXiThmsfdPVfqFv3adnYv2V%2FrZ%2Ftt2QYTG9Yw3%2Fi90gY6mgGpvm0Ug%2Fjd%2BBcXYBG%2BHlJC07%2BXmSbDHNIkOFmr%2Fsh1wEPXEonOQgpsLZShbkwWtGMVfymI7eBfDAIoeIfKvy16v2873hrxDwnYyOqEZLEMJhIYX22I23Qa7UZ%2FT3N4rby9Y9c51bq5SFVsZw4uxhukfuy%2BP%2FTrZ%2B%2BcoCMeOM5BUkYE0qtQFeWy6QdAOwb7NIMSrGpxy%2Fa3Fl4i&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20260709T113950Z&X-Amz-SignedHeaders=host&X-Amz-Expires=1799&X-Amz-Credential=ASIA2YR6PYW5XIPR4SH7%2F20260709%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Signature=ccd9eafe8beb4d46c3192f8faed149459fbaf0edde9918c73d870f35b1eb31fc',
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
  imgSrc: 'https://media.licdn.com/dms/image/v2/D4D22AQEcCv44IMdLgw/feedshare-shrink_800/B4DZzd.civGcAc-/0/1773250660890?e=1785369600&v=beta&t=6pB0QUMFruYZD5ylyIudn6NDDxohJIW0w0B71MicUO4',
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

