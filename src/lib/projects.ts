export interface Project {
  id: string;
  title: string;
  category: "fullstack" | "ai" | "mobile" | "tools" | "ecommerce" | "all";
  categoryLabel: string;
  description: string;
  technologies: string[];
  liveLink: string;
  githubLink?: string;
  image: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AI E-Commerce Store",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    description: "A modern AI-assisted e-commerce platform with a premium UI, product browsing, product details, shopping cart, checkout flow, and responsive design.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "AI"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Daraz",
    image: "/projects/ai_ecommerce.png",
    featured: true
  },
  {
    id: "2",
    title: "YouTube Thumbnail Downloader",
    category: "tools",
    categoryLabel: "Web Utility",
    description: "A fast web utility that allows users to retrieve and download YouTube video thumbnails in different available resolutions.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "YouTube API"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/tools",
    image: "/projects/thumbnail_downloader.png"
  },
  {
    id: "3",
    title: "AI Writer & Paraphraser",
    category: "ai",
    categoryLabel: "AI SaaS",
    description: "An AI-powered writing platform for generating, rewriting, improving, and paraphrasing content using generative AI.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Google Gemini API"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/tools",
    image: "/projects/ai_writer.png",
    featured: true
  },
  {
    id: "4",
    title: "AI SaaS Dashboard",
    category: "ai",
    categoryLabel: "AI Dashboard",
    description: "A modern SaaS dashboard designed around AI-powered features, analytics, user management, and application workflows.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Supabase", "AI APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/role-dash-demo",
    image: "/projects/ai_saas_dashboard.png"
  },
  {
    id: "5",
    title: "AI Agents Platform",
    category: "ai",
    categoryLabel: "AI Agents",
    description: "AI-powered agents designed to automate tasks, process information, interact with users, and perform specialized workflows.",
    technologies: ["Next.js", "TypeScript", "AI APIs", "Gemini", "OpenAI"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/cms",
    image: "/projects/ai_agents.png"
  },
  {
    id: "6",
    title: "Restaurant Website — Kababjee",
    category: "fullstack",
    categoryLabel: "Web Design",
    description: "A modern responsive restaurant website featuring a premium interface, menu presentation, restaurant information, contact sections, and mobile-first design.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/kababjee",
    image: "/projects/kababjee.png"
  },
  {
    id: "7",
    title: "POS & Inventory System",
    category: "fullstack",
    categoryLabel: "Enterprise App",
    description: "A complete business management application for handling products, inventory, sales, cashier operations, reports, and administrative workflows.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/flow-pos-ai",
    image: "/projects/pos_inventory.png",
    featured: true
  },
  {
    id: "8",
    title: "GEG VPN — Android App",
    category: "mobile",
    categoryLabel: "Mobile & Security",
    description: "An Android VPN application designed around OpenVPN and WireGuard connectivity with subscription plans, authentication, advertisements, and server management.",
    technologies: ["Flutter", "Dart", "OpenVPN", "WireGuard", "Firebase", "Google AdMob"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Geg-VPN",
    image: "/projects/geg_vpn.png",
    featured: true
  },
  {
    id: "9",
    title: "Offline Maps Platform",
    category: "fullstack",
    categoryLabel: "Geospatial",
    description: "A production-oriented offline mapping solution with locally hosted map tiles, Angular frontend integration, Leaflet maps, and .NET backend tile serving.",
    technologies: ["Angular", "Leaflet.js", ".NET Core 8", "Node.js", "MBTiles", "QGIS"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Offline-Map-",
    image: "/projects/offline_maps.png",
    featured: true
  },
  {
    id: "10",
    title: "Goryl — Social Commerce",
    category: "ecommerce",
    categoryLabel: "Social Commerce",
    description: "A mobile-first video-focused marketplace inspired by social-commerce platforms, combining social feeds with product discovery, buying, seller profiles, chat, and order management.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Firebase", "Zustand"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04",
    image: "/projects/goryl_commerce.png",
    featured: true
  },
  {
    id: "11",
    title: "Saylani AI Chatbot & Website",
    category: "ai",
    categoryLabel: "AI Chatbot",
    description: "An AI-powered chatbot solution for answering FAQs and assisting users with Saylani welfare services, Roti Bank information, donations, and registration workflows.",
    technologies: ["TypeScript", "Next.js", "JavaScript", "Web Integration"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/SaylaniUpdatedWebsite",
    image: "/projects/saylani_chatbot.png"
  },
  {
    id: "12",
    title: "Fake GPS / Location App",
    category: "mobile",
    categoryLabel: "Mobile App",
    description: "An Android application prototype for testing location-based functionality using system mock-location capabilities.",
    technologies: ["Flutter", "Dart", "Mapbox", "Geolocation APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/123go",
    image: "/projects/fake_gps.png"
  },
  {
    id: "13",
    title: "FlyGuys — Travel Platform",
    category: "fullstack",
    categoryLabel: "Platform",
    description: "A dynamic travel and flight booking focused application with modern UI, listings, and user-friendly navigation.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/flyguys",
    image: "/projects/flyguys.png"
  },
  {
    id: "14",
    title: "Dev Insights Blog — CMS",
    category: "fullstack",
    categoryLabel: "CMS Platform",
    description: "A modern content publishing platform with dynamic blog pages, categories, SEO optimization, structured metadata, and database-powered content management.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/cms",
    image: "/projects/dev_insights_cms.png"
  },
  {
    id: "15",
    title: "NASA Space App",
    category: "fullstack",
    categoryLabel: "Space & Science",
    description: "Web-based NASA space exploration project involving space data APIs, visualization, scientific information display, and interactive user interfaces.",
    technologies: ["JavaScript", "APIs", "Batchfile", "NASA APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Nasa-Space-App",
    image: "/projects/nasa_space_app.png"
  },
  {
    id: "16",
    title: "Zaillisy Mobile & Web App",
    category: "ecommerce",
    categoryLabel: "Marketplace",
    description: "A marketplace and e-commerce application designed for multiple sellers with seller registration, product management, customer shopping, orders, and dashboards.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Zaillisy",
    image: "/projects/zaillisy.png"
  },
  {
    id: "17",
    title: "PDF & Document Tools",
    category: "tools",
    categoryLabel: "Productivity",
    description: "A collection of browser-based utilities for working with PDF and document files, including conversion, processing, and productivity workflows.",
    technologies: ["Next.js", "JavaScript", "TypeScript", "Client-Side Processing"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/tools",
    image: "/projects/pdf_tools.png"
  },
  {
    id: "18",
    title: "Image Tools Platform",
    category: "tools",
    categoryLabel: "Image Processing",
    description: "A collection of browser-based image utilities for image processing, conversion, optimization, and other common image workflows.",
    technologies: ["Next.js", "React", "TypeScript", "Client-Side Processing"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/tools",
    image: "/projects/image_tools.png"
  },
  {
    id: "19",
    title: "Crypto Dashboard & Exchange",
    category: "fullstack",
    categoryLabel: "FinTech",
    description: "Cryptocurrency dashboard and exchange platform with real-time data, charts, portfolio tracking, and trading interfaces.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Crypto APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Crypto-Dashboard",
    image: "/projects/crypto_dashboard.png"
  },
  {
    id: "20",
    title: "Flutter Mobile Applications",
    category: "mobile",
    categoryLabel: "Mobile Suite",
    description: "Multiple Flutter-based Android applications covering VPN, location-based functionality, utilities, authentication, advertisements, subscriptions, and API integrations.",
    technologies: ["Flutter", "Dart", "Android", "Firebase", "REST APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/FreeVPN-App-Flutter",
    image: "/projects/flutter_mobile_suite.png"
  },
  {
    id: "21",
    title: "Real-Time Task Management (Trello Lite)",
    category: "fullstack",
    categoryLabel: "Productivity App",
    description: "A real-time Trello-inspired task management application with boards, lists, drag-and-drop cards, collaboration, and live updates.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Real-Time APIs"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Real-Time-Task-Management-App-Trello-lite-",
    image: "/projects/trello_lite.png"
  },
  {
    id: "22",
    title: "Mapping Platform (Leaflet)",
    category: "fullstack",
    categoryLabel: "Geospatial",
    description: "Interactive mapping application with custom layers, markers, route visualization, and geographic data processing using JavaScript and Leaflet.",
    technologies: ["JavaScript", "Leaflet.js", "Map APIs", "Geospatial Data"],
    liveLink: "#",
    githubLink: "https://github.com/Mubashirshah04/Map",
    image: "/projects/mapping_leaflet.png"
  }
];
