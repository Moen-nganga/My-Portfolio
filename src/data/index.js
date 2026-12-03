export const personalInfo = {
  name: "MOEN MBURU",
  title: "Full-Stack Developer",
  initials: "MM",
  tagline: "Building Beautiful,\nFast Interfaces",
  bio: "Full Stack Developer specializing in Automation Engineering, Data Analysis and Devops systems.",
  location: "Nairobi, Kenya",
  timezone: "EAT (UTC+3)",
  email: "moenmburu41@gmail.com",
  phone: +254793750205,
  github: "https://github.com/Moen-nganga",
  telegram: "https://t.me/moen41",
  reddit: "https://reddit.com/user/skintyfia44",
  available: true,
}

export const stats = [
  { label: "Years Experience", value: "4" },
  { label: "Projects Worked On", value: "15+" },
  { label: "Happy Clients", value: "10+" },
]

export const skills = {
  frontend: ["React", "JavaScript", "TypeScript", "Go", "C++", "Tailwind CSS", "Python"],
  backend: ["Node.js", "Django", "Java"],
  database: ["MySQL", "PostgreSQL", "Oracle"],
  automation: ["n8n", "Playwright", "Puppeteer", "Selenium"],
}

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    description: "The programming languages I reach for across web apps, automation scripts and systems work.",
    items: [
      { name: "JavaScript", description: "For building interfaces, APIs and automation scripts." },
      { name: "TypeScript", description: "Typed code for larger React and Node projects that need to stay maintainable." },
      { name: "Python", description: "Scripting, data handling and backend work with Django." },
      { name: "Go", description: "Fast, simple services and command line tools." },
      { name: "C++", description: "For creating pixel art applications, including game development with SDL2 and Locomotion." },
      { name: "Java", description: "Object oriented backend development." },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Building fast, responsive and polished interfaces that feel good to use on any screen.",
    items: [
      { name: "React", description: "Component driven interfaces with hooks, routing and clean state management." },
      { name: "Tailwind CSS", description: "Consistent, responsive styling and design systems without the CSS bloat." },
      { name: "Framer Motion", description: "Smooth page transitions and micro interactions." },
      { name: "Astro", description: "Server first architecture for modern applications." },
      { name: "SvelteKit", description: "SvelteKit applications optimized for fast loading times and quality SEO." },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server side logic, APIs and integrations that keep the frontend fed and the data safe.",
    items: [
      { name: "Node.js", description: "REST APIs and serverless functions for web products." },
      { name: "Django", description: "Batteries included Python backends with solid data models and automation scripts." },
      { name: "Java", description: "Structured backend services where strong typing matters." },
      { name: "Next.js", description: "Structured framework for routing, data fetching and optimization." },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Designing schemas and writing queries that stay fast and reliable as data grows.",
    items: [
      { name: "PostgreSQL", description: "Relational modelling, indexing and advanced queries." },
      { name: "MySQL", description: "Everyday relational storage for web applications." },
      { name: "Oracle", description: "Enterprise database work and PL/SQL fundamentals." },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    description: "Scripts, bots and workflows that remove repetitive work and connect tools together.",
    items: [
      { name: "n8n", description: "No code workflows that link apps, APIs and teams together." },
      { name: "Playwright", description: "Reliable browser automation and end to end testing." },
      { name: "Puppeteer", description: "Headless Chrome scripting for scraping and page automation." },
      { name: "Selenium", description: "Cross browser automation and test suites." },
    ],
  },
]

export const projects = [
  {
    title: "Devvit App",
    description: "A Devvit app designed to protect users from online fraud through flagging scams, and keeping classified database records of past-proven scammers",
    tags: ["Security", "Reddit App", "TypeScript"],
    image: "/projects/devvit-app.webp",
    link: "https://github.com/Moen-nganga/Devvit-Watchlist-App",
  },
  {
    title: "Chatbot-Extension",
    description: "An Open Source powered extension designed to run on your browser - assist you in doing some quick research, and help you perform simple tasks",
    tags: ["Browser Extension", "AI", "Open Source"],
    image: "/projects/chatbot-extension.webp",
    link: "https://github.com/Moen-nganga/Chatbot-Extension",
  },
  {
    title: "Marketplace-Ke",
    description: "Marketplace Ke is a free peer-to-peer online marketplace that allows registered users in Kenya to post listings for items they wish to sell, or buy items from other local sellers",
    tags: ["Marketplace", "Platform", "Web App"],
    image: "/projects/marketplace-ke.webp",
    link: "https://github.com/Moen-nganga/Marketplace-Ke",
  },
  {
    title: "Reddit-Scraper",
    description: "A puppeteer browser automation tool created to mimic human-like behaviour, and perform designated actions across Reddit",
    tags: ["Automation", "Puppeteer", "JavaScript"],
    image: "/projects/reddit-scraper.webp",
    link: "https://github.com/Moen-nganga/Reddit-Scraper",
  },
  {
    title: "Metadata-Converter",
    description: "A Metadata conversion tool that allows users to change the EXIF thumbnails and ICC profile of images",
    tags: ["Tool", "Images", "JavaScript"],
    image: "/projects/metadata-converter.webp",
    link: "https://github.com/Moen-nganga/Metadata-Converter",
  },
  {
    title: "livePDF",
    description: "PDF creation and editing tool that runs completely on your browser",
    tags: ["Tool", "PDF", "TypeScript"],
    image: "/projects/livepdf.webp",
    link: "https://github.com/Moen-nganga/livePDF",
  },
]


export const process = [
  {
    step: 1,
    title: "Planning layouts and Frameworks",
    duration: "1-2 Days",
    description: "Understanding your goals, requirements and project scope.",
    activities: ["Free consultation call", "Requirements gathering", "Timeline estimation", "Resource Planning"],
    deliverables: ["Project scope", "Timeline", "Investment proposal"],
  },
  {
    step: 2,
    title: "Design & Prototype",
    duration: "2-3 Days",
    description: "Creating wireframes and UI mockups for your approval.",
    activities: ["UI mockups", "Color & typography", "Component planning"],
    deliverables: ["Design prototype", "Style guide", "Component list"],
  },
  {
    step: 3,
    title: "Development",
    duration: "1-4 Weeks",
    description: "Building your project with clean, maintainable code.",
    activities: ["Component development", "Responsive styling", "API integration"],
    deliverables: ["Production code", "Progress updates", "Beta access"],
  },
  {
    step: 4,
    title: "Launch & Support",
    duration: "1-2 Days",
    description: "Deploying your project and ensuring everything runs smoothly.",
    activities: ["Deployment", "Performance checks", "Final testing"],
    deliverables: ["Live site", "Documentation", "Support plan"],
  },
]