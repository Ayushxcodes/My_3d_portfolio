const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Education",
    link: "#education",
  },
];

const personalInfo = {
  name: "Ayush Pandey",
  role: "Full-Stack Developer",
  phone: "+91-9179793238",
  email: "krish989pandey@gmail.com",
  location: "Indore, Madhya Pradesh, India",
  summary:
    "Full-Stack Developer with professional IT experience and hands-on expertise in building web applications using React, Next.js, TypeScript, Node.js, and modern database technologies. Experienced in developing RESTful APIs, authentication systems, real-time applications, and database-driven solutions. Familiar with AI-powered application development, third-party API integrations, and building responsive user interfaces.",
  languages: ["Hindi", "English"],
  interests: ["Novel Reading", "Gaming"],
};

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Years of IT Experience" },
  { value: 7, suffix: "+", label: "Full-Stack & AI Projects" },
  { value: 20, suffix: "+", label: "Technologies & Tools" },
  { value: 4, suffix: "+", label: "Live Deployed Platforms" },
];

const logoIconsList = [
  { imgPath: "/images/logos/company-logo-1.png", name: "Partner 1" },
  { imgPath: "/images/logos/company-logo-2.png", name: "Partner 2" },
  { imgPath: "/images/logos/company-logo-3.png", name: "Partner 3" },
  { imgPath: "/images/logos/company-logo-4.png", name: "Partner 4" },
  { imgPath: "/images/logos/company-logo-5.png", name: "Partner 5" },
  { imgPath: "/images/logos/company-logo-6.png", name: "Partner 6" },
  { imgPath: "/images/logos/company-logo-7.png", name: "Partner 7" },
  { imgPath: "/images/logos/company-logo-8.png", name: "Partner 8" },
  { imgPath: "/images/logos/company-logo-9.png", name: "Partner 9" },
  { imgPath: "/images/logos/company-logo-10.png", name: "Partner 10" },
  { imgPath: "/images/logos/company-logo-11.png", name: "Partner 11" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Full-Stack Architecture",
    desc: "Building end-to-end web applications with React, Next.js, TypeScript, Node.js, PostgreSQL, MongoDB, and Prisma ORM.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Real-Time & AI Workflows",
    desc: "Designing event-driven WebSockets, Socket.io integrations, and AI-powered pipelines using OpenAI & LLM APIs.",
  },
  {
    imgPath: "/images/time.png",
    title: "Scalable & Secure APIs",
    desc: "Engineering RESTful APIs, role-based access control, load-balanced workflows, and secure client-server communication.",
  },
];

const techStackImgs = [
  {
    name: "React & Next.js",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "AI & LLM Systems",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Node.js & APIs",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Three.js & 3D UI",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Git & DevOps",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React & Next.js",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "AI & LLM Systems",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js & APIs",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js & 3D UI",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git & Databases",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const technicalSkills = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "ShadCN",
      "Three.js",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Socket.io",
      "WebSocket",
      "Authentication & Authorization",
    ],
  },
  {
    category: "Databases & ORM",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Prisma ORM"],
  },
  {
    category: "AI Integration",
    items: [
      "OpenAI API",
      "LLM APIs",
      "Agentic AI Systems",
      "AI-powered Application Workflows",
    ],
  },
  {
    category: "Tools & Technologies",
    items: ["Git", "GitHub", "Puppeteer", "Postman", "cURL", "Wireshark", "C++"],
  },
  {
    category: "Core Concepts",
    items: [
      "Data Structures",
      "OOP",
      "Database Design",
      "Client-Server Architecture",
      "TCP/IP",
      "HTTP/HTTPS",
      "DNS",
      "WebSockets",
      "API Security",
      "CORS",
    ],
  },
];

const expCards = [
  {
    review:
      "IT Associate at Saturn Consulting Group (New Delhi, India) — contributing to business web applications, full-stack integrations, API communication, and client-server troubleshooting.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "IT Associate — Saturn Consulting Group",
    date: "May 2025 – Present · New Delhi, India",
    sectionLabel: "Responsibilities",
    responsibilities: [
      "Contribute to the development and maintenance of business web applications and software solutions.",
      "Work with frontend components, backend APIs, database operations, and application integrations to support end-to-end software functionality.",
      "Handle application debugging, issue investigation, and troubleshooting across client-server workflows.",
      "Collaborate on API communication, authentication, data handling, and application performance improvements.",
      "Use Git-based version control and development workflows to maintain and improve application code.",
    ],
  },
  {
    review:
      "Production Campus & Examination Engineering — built live examination, proctoring, role-based access control, and load-balanced workflows for GEHU Connect.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Full-Stack Engineer — GEHU Connect",
    date: "2025 – Present · gehuconnect.tech",
    sectionLabel: "Key Contributions",
    responsibilities: [
      "Contributed to an internal campus management platform supporting student, faculty, and administrative workflows.",
      "Developed examination management functionality supporting live examinations, online assessments, and proctored workflows.",
      "Implemented user management, role-based access control, and application scalability / load-balancing mechanisms for concurrent examination traffic.",
    ],
  },
  {
    review:
      "Real-Time Media & CMS Architecture — engineered editorial CMS workflows, high-frequency updates, and scalable delivery for Gonzoom.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Full-Stack Developer — Gonzoom",
    date: "2025 – Present · gonzoom.in",
    sectionLabel: "Key Contributions",
    responsibilities: [
      "Worked on a content management system (CMS) supporting article publishing, editorial workflows, and centralized content management.",
      "Developed user management and access control functionality for different platform roles and permissions.",
      "Built high-frequency content update workflows, real-time data delivery, and load-balanced architecture for concurrent users.",
    ],
  },
];

const expLogos = [
  { name: "logo1", imgPath: "/images/logo1.png" },
  { name: "logo2", imgPath: "/images/logo2.png" },
  { name: "logo3", imgPath: "/images/logo3.png" },
];

const featuredProjects = [
  {
    id: "gehu-connect",
    title: "GEHU Connect – Campus Management & Examination Portal",
    period: "2025 – Present",
    description:
      "Internal campus management platform supporting student, faculty, and administrative workflows with live proctored examinations, event scheduling, role-based access control, and load-balanced scalability.",
    tech: ["React", "Node.js", "REST APIs", "RBAC", "Load Balancing"],
    liveUrl: "https://gehuconnect.tech",
    liveLabel: "gehuconnect.tech",
    imgPath: "/images/project1.png",
  },
  {
    id: "gonzoom",
    title: "Gonzoom – Real-Time Digital Media & News Platform",
    period: "2025 – Present",
    description:
      "Digital media platform combining social publishing, news distribution, editorial CMS workflows, role-based permissions, and real-time high-frequency content delivery.",
    tech: ["CMS", "Real-Time Data", "Backend APIs", "Scalable Architecture"],
    liveUrl: "https://gonzoom.in",
    liveLabel: "gonzoom.in",
    imgPath: "/images/project2.png",
    bgClass: "bg-[#FFEFDB]",
  },
  {
    id: "automatezap",
    title: "AutomateZap – AI-Powered Workflow Automation Platform",
    period: "2025",
    description:
      "Full-stack workflow automation platform inspired by Jira and Zapier featuring an AI assistant, drag-and-drop workflow builder, Kanban boards, sprint management, event-driven webhooks, and WebSockets.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "OpenAI API",
      "Tailwind CSS",
      "Prisma",
    ],
    liveUrl: "https://automation-zappier.vercel.app",
    liveLabel: "automation-zappier.vercel.app",
    imgPath: "/images/project3.png",
    bgClass: "bg-[#FFE7EB]",
  },
];

const otherProjects = [
  {
    title: "ScrapeFlow – Automated Web Scraping Tool",
    period: "Nov 2024 – Dec 2024",
    tech: ["React.js", "Node.js", "Puppeteer", "MongoDB", "Prisma", "ShadCN"],
    highlights: [
      "Automated browser interactions and dynamic website data extraction with Puppeteer.",
      "Implemented Prisma database operations and robust handling for scraping errors, timeouts, and failed requests.",
    ],
    linkLabel: "GitHub: scrape-flow",
    linkUrl: "https://github.com/search?q=scrape-flow",
  },
  {
    title: "Healthcare Agentic System",
    period: "2025",
    tech: ["Python", "LLM APIs", "Node.js", "React.js"],
    highlights: [
      "Built an AI-powered healthcare workflow system using LLM APIs and interconnected agentic modules.",
      "Designed secure API communication and intelligent decision pipelines across application services.",
    ],
    linkLabel: "GitHub: healthcare_agentic",
    linkUrl: "https://github.com/search?q=healthcare_agentic",
  },
  {
    title: "LedgerWorks – Financial Ledger Application",
    period: "2025",
    tech: ["React.js", "Node.js", "PostgreSQL", "Prisma"],
    highlights: [
      "Built a financial ledger app with role-based access control, transaction history, and exportable financial reports.",
      "Modeled transactions in PostgreSQL with Prisma and enforced CORS policies and secure RESTful APIs.",
    ],
  },
  {
    title: "3D Portfolio Website",
    period: "Jan 2025 – Feb 2025",
    tech: ["React.js", "Three.js", "React Three Fiber"],
    highlights: [
      "Designed and developed an interactive 3D portfolio website with compressed assets and lazy loading.",
      "Deployed on Vercel for fast global content delivery.",
    ],
    linkLabel: "my-3d-portfolio-zeta.vercel.app",
    linkUrl: "https://my-3d-portfolio-zeta.vercel.app",
  },
];

const educationList = [
  {
    institution: "Medicaps University",
    degree: "B.Tech. Computer Science & Engineering",
    period: "2022 – 2026",
    location: "Indore, Madhya Pradesh",
    score: "CGPA: 8.3/10",
    highlights: [
      "Focused on Data Structures, OOP, Database Design, and Client-Server Architecture.",
      "Applied networking and security concepts including TCP/IP, HTTP/HTTPS, DNS, WebSockets, API Security, and CORS across full-stack projects.",
    ],
  },
  {
    institution: "B.B.S. H.S. School",
    degree: "Higher Secondary (Class XII)",
    period: "2022",
    location: "Rewa, Madhya Pradesh",
    score: "Percentage: 76.20%",
    highlights: [
      "Completed Higher Secondary education with a strong foundation in science and mathematics.",
    ],
  },
];

const testimonials = [];

const socialImgs = [
  {
    name: "linkedin",
    label: "LinkedIn",
    imgPath: "/images/linkedin.png",
    url: "https://www.linkedin.com",
  },
  {
    name: "email",
    label: "Email",
    imgPath: "/images/chat.png",
    url: "mailto:krish989pandey@gmail.com",
  },
  {
    name: "github",
    label: "GitHub",
    imgPath: "/images/code.svg",
    url: "https://github.com",
  },
];

export {
  personalInfo,
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  featuredProjects,
  otherProjects,
  technicalSkills,
  educationList,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
