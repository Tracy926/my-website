// index.js
// all the informatio being called in the other jsx files

export  const navigation = ["home", "timeline", "about", "work", "contact"];

export const servicesData = [
  {
    title: "FullStack Development",
    description:
      "Your business deserves a fast, secure, and future-proof digital foundation. I develop custom web apps with clean architecture, optimized databases, and seamless integrations—ensuring reliability at every layer.",
    items: [
      {
        title: "Backend Engineering",
        description: "(REST/GraphQL APIs, Microservices, Auth Systems)",
      },
      {
        title: "Frontend Excellence",
        description: "(React, Vue, TypeScript, Interactive UI/UX)",
      },
      {
        title: "Database Design",
        description: "(SQL/NoSQL Optimization, Scalable Structures)",
      },
    ],
  },
  {
    title: "DevOps & Cloud Solutions",
    description:
      "Deploying software shouldn't be a gamble. I automate infrastructure, enforce security, and leverage cloud platforms (AWS/Azure) to keep your app running smoothly—24/7, at any scale.",
    items: [
      {
        title: "CI/CD Pipelines",
        description: "(GitHub Actions, Docker, Kubernetes)",
      },
      {
        title: "Server Management ",
        description: "(Linux, Nginx, Load Balancing)",
      },
      {
        title: "Performance Tuning",
        description: "(Caching, Compression, Lighthouse 90+ Scores)",
      },
    ],
  },
  {
    title: "Security & Optimization",
    description:
      "Slow or hacked apps destroy trust. I harden security (XSS/SQLI protection, OAuth) and optimize bottlenecks so your app stays fast, safe, and scalable as you grow.",
    items: [
      {
        title: "Code Audits",
        description: "(Refactoring, Tech Debt Cleanup)",
      },
      {
        title: "Pen Testing",
        description: "(Vulnerability Assessments)",
      },
      {
        title: "SEO Tech Stack",
        description: "(SSR, Metadata, Structured Data)",
      },
    ],
  },
  {
    title: "Web & Mobile Apps",
    description:
      "A clunky interface can sink even the best ideas. I craft responsive, pixel perfect web and mobile apps (React Native/Flutter) that users love—bridging design and functionality seamlessly.",
    items: [
      {
        title: "Cross-Platform Apps",
        description: "(Single codebase for iOS/Android/Web)",
      },
      {
        title: "PWAs",
        description: "(Offline mode, Push Notifications)",
      },
      {
        title: "E-Commerce",
        description: "(Checkout flows, Payment Gateways, Inventory APIs)",
      },
    ],
  },
];
export const projects = [
  {
    id: 1,
    name: "E-commerce Store Website",
    description:
      "An online store specializing in selling Wuthering Waves merch with support for up to 3 different currencies and item filters.",
    href: "",
    image: "/assets/projects/wuwa-store.png",
    bgImage: "/assets/projects/wuwa-store.png",
    frameworks: [
      { id: 1, name: "PhP" },
      { id: 2, name: "MySQL" },
    ],
  },
];
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/tracyyy.chua/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/dave-bolima/" },
  { name: "GitHub", href: "https://github.com/CuteLiShiYa" },
];

export const timelineData = [
  {
    year: "2020",
    title: "Graduated HS from GCC",
    description: [
      "Graduated with Excellent Honor",
      "Part of the swimming varisty team",
    ],
  },
  {
    year: "2022",
    title: "Graduated SHS from De La Salle University Integrated School",
    description:
      "Grduated with Silver Honor",
  },
  {
    year: "2026",
    title: "Graduated College from De La Salle University",
    description: [
      "Associated Vice President - Peer Tutor Society",
      "Consistent First Dean's Lister",
      "Graduated Magna Cum Laude",
    ],
  },
];