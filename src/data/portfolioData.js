// Shared htm + React binding and verified portfolio data (sourced from Gunshika Agarwal's resume & legacy portfolio)
(function () {
  window.html = window.htm.bind(window.React.createElement);
  window.PortfolioComponents = window.PortfolioComponents || {};

  window.PORTFOLIO_DATA = {
    identity: {
      eyebrow: "HELLO, WORLD! I'M",
      firstName: "GUNSHIKA",
      lastName: "AGARWAL",
      fullName: "Gunshika Agarwal",
      heroSubtitle: "Full-Stack Developer | AI Enthusiast | Creative Builder",
      heroRoleLine: "FULL-STACK DEVELOPER & AI ENGINEER",
      heroBio:
        "I build digital experiences that combine thoughtful design, intelligent technology and real-world impact — from multi-agent AI pipelines and workflow orchestration to scalable full-stack products.",
      portraitHero: "assets/gunshika-portrait-clean.png",
      portraitBanner: "assets/retro-banner.png",
      resumeUrl: "Gunshika%20Agarwal.pdf",
      location: "Delhi, India",
      email: "gunshikaagarwaldpr@gmail.com",
      phone: "+91-8979660550",
      availability: "Open to Full-Stack & AI Engineering Internships & Builds",
      links: {
        github: "https://github.com/Gunshi23",
        portfolioRepo: "https://github.com/Gunshi23/My_Portfolio",
        linkedin: "https://www.linkedin.com/in/gunshika-agarwal-091124296",
        email: "mailto:gunshikaagarwaldpr@gmail.com",
      },
    },

    floatingTechBadges: [
      { label: "React", accent: "#A80020", depth: 1.35, pos: "top-4 -left-4 sm:-left-8", anim: "float-badge-1" },
      { label: "JavaScript", accent: "#590018", depth: 1.0, pos: "top-16 -right-3 sm:-right-8", anim: "float-badge-2" },
      { label: "Python", accent: "#8C0021", depth: 1.5, pos: "bottom-32 -left-4 sm:-left-10", anim: "float-badge-3" },
      { label: "Node.js", accent: "#590018", depth: 1.2, pos: "bottom-20 -right-3 sm:-right-7", anim: "float-badge-4" },
      { label: "AI", accent: "#A80020", depth: 1.6, pos: "-bottom-4 left-1/2 -translate-x-1/2", anim: "float-badge-5" },
    ],

    didYouKnow: {
      scriptIntro: "Let me introduce myself",
      headlinePrefix: "DID YOU",
      headlineEmphasis: "KNOW",
      headlineScript: "that...",
      statLead: "~25% faster page loads & ~30% less code duplication",
      context:
        "I'm a Full Stack Developer and AI Engineer (B.Tech CS, 2027) at ABES Engineering College (AKTU), specialising in AI Agents, agentic workflows, LLM integrations, and scalable Node.js & React systems. From refactoring production UI modules at LearnNex and building full-stack products at Appsmediaz to designing FinTech prototypes in Figma, I own product development end-to-end.",
      stats: [
        { value: "~25%", label: "Page Load Improvement", detail: "LearnNex core user flows" },
        { value: "~30%", label: "Less Code Duplication", detail: "Refactored legacy UI modules" },
        { value: "5+", label: "Shipped Projects", detail: "AI Agents, Full-Stack & UX" },
        { value: "7.9", label: "B.Tech CS CGPA", detail: "ABES Engineering College" },
      ],
    },

    projects: [
      {
        id: "manthan-ai",
        title: "Manthan.ai",
        subtitle: "Multi-Agent AI Automation Platform",
        category: "AI & Agents",
        featured: true,
        tag: "orbit-23.vercel.app",
        badge: "Featured · Multi-Agent AI",
        screenshot: "assets/projects/manthan-ai.png",
        summary:
          "Autonomous multi-agent AI marketing and business intelligence platform combining LLM orchestration, customer segmentation, and automated campaign workflows into a unified command center.",
        highlights: [
          "Built a multi-agent AI system with LLM integrations and workflow automation for customer intelligence, campaign automation, and business decision systems.",
          "Designed agentic orchestration pipelines enabling autonomous data analysis, business intelligence dashboards, and end-to-end process automation.",
        ],
        stack: ["AI Agents", "LLM Integrations", "React", "Node.js", "Workflow Orchestration"],
        architectureNodes: ["Customer Signals", "Planner Agent", "LLM Reasoning", "BI Automation"],
        links: [
          { label: "Live Demo", url: "https://orbit-23.vercel.app/", type: "live" },
          { label: "GitHub", url: "https://github.com/Gunshi23/Manthan", type: "github" },
        ],
        accentGradient: "from-[#740924] via-[#590018] to-[#39000F]",
      },
      {
        id: "manashray",
        title: "ManAshray",
        subtitle: "Student Mental Wellness Platform",
        category: "Full Stack",
        featured: true,
        tag: "man-ashray-s3he.vercel.app",
        badge: "Featured · SIH Top 10%",
        screenshot: "assets/projects/manashray.png",
        summary:
          "Full-stack college mental wellness platform offering self-assessments, peer-support forums, confidential counselor appointment booking, and progress tracking with JWT authentication — Top 10% at Smart India Hackathon.",
        highlights: [
          "Built full-stack wellness platform with appointment booking, peer forums, assessments, REST APIs, and JWT authentication — Top 10% at Smart India Hackathon.",
          "Architected session management and progress tracking system, delivering production-ready software with scalable Node.js/MongoDB backend.",
        ],
        stack: ["React.js", "Node.js", "MongoDB", "JWT Auth", "REST APIs"],
        architectureNodes: ["Assessments UI", "JWT Session Guard", "Booking & Forums", "Progress Store"],
        links: [
          { label: "Live Demo", url: "https://man-ashray-s3he.vercel.app/", type: "live" },
          { label: "GitHub", url: "https://github.com/Gunshi23/ManAshray", type: "github" },
        ],
        accentGradient: "from-[#A80020] via-[#590018] to-[#39000F]",
      },
      {
        id: "studysphere",
        title: "StudySphere",
        subtitle: "AI-Powered Collaborative Learning Platform",
        category: "Full Stack",
        featured: false,
        tag: "studysphere-pi.vercel.app",
        badge: "Full Stack · Learning",
        screenshot: "assets/projects/studysphere.png",
        summary:
          "Collaborative virtual study platform built with Next.js, Node.js, Express, and MongoDB featuring real-time study rooms, authentication, and responsive state management for concurrent student workflows.",
        highlights: [
          "Built scalable full-stack platform with REST API integrations, authentication, responsive UI, and state management for collaborative study sessions.",
          "Architected maintainable backend with Node.js/Express.js and MongoDB, optimising data flows and supporting concurrent user workflows at scale.",
        ],
        stack: ["Next.js", "React.js", "Node.js", "MongoDB", "REST APIs"],
        architectureNodes: ["Virtual Rooms", "Auth & State", "Express REST API", "MongoDB Sync"],
        links: [
          { label: "Live Demo", url: "https://studysphere-pi.vercel.app/", type: "live" },
          { label: "GitHub", url: "https://github.com/Gunshi23/studysphere", type: "github" },
        ],
        accentGradient: "from-[#8C0021] via-[#590018] to-[#39000F]",
      },
      {
        id: "derma-ai-agent",
        title: "DermaSolve.ai",
        subtitle: "Agentic Healthcare & Dermatology Assistant",
        category: "AI & Agents",
        featured: false,
        tag: "derma-solve-ai.vercel.app",
        badge: "AI Agent · n8n + LLM",
        screenshot: "assets/projects/dermasolve-ai.png",
        summary:
          "Production AI dermatology assistant combining n8n workflow automation, prompt engineering, and multi-turn LLM reasoning to deliver guided skin analysis and holistic remedy insights.",
        highlights: [
          "Built a production AI agent using n8n, LLM integrations, and multi-step workflow automation for intelligent dermatology diagnosis assistance.",
          "Designed full agentic pipeline: prompt engineering, API orchestration, and LLM-powered decision-making across multi-turn reasoning workflows.",
        ],
        stack: ["n8n", "LLM Applications", "Prompt Engineering", "API Orchestration", "AI APIs"],
        architectureNodes: ["Patient Intake", "n8n Orchestrator", "Multi-Turn LLM", "Guided Triage"],
        links: [
          { label: "Live Demo", url: "https://derma-solve-ai.vercel.app/", type: "live" },
          { label: "AI Agent Repo", url: "https://github.com/Gunshi23/derma-ai-agent/tree/main", type: "github" },
        ],
        accentGradient: "from-[#6E0520] via-[#4C0014] to-[#39000F]",
      },
      {
        id: "arthaquest",
        title: "ArthaQuest",
        subtitle: "Gamified FinTech Platform & Prototype",
        category: "UI / UX",
        featured: false,
        tag: "artha-quest.vercel.app",
        badge: "IIT Roorkee Hackathon Finalist",
        screenshot: "assets/projects/arthaquest.png",
        summary:
          "Gamified financial-literacy platform and 10+ screen Figma prototype driving user engagement through interactive learning quests, live market mechanics, and AI-guided financial intelligence — Finalist at IIT Roorkee FinTech Hackathon.",
        highlights: [
          "Designed 10+ high-fidelity Figma screens for a gamified financial-literacy platform driving user engagement through interactive learning mechanics.",
          "Finalist at IIT Roorkee FinTech Design Hackathon; demonstrated end-to-end product thinking from UX research to interactive prototype delivery.",
        ],
        stack: ["Figma", "React", "UX Research", "Interactive Prototype", "Gamification"],
        architectureNodes: ["UX Research", "10+ Screens", "Quest Mechanics", "Live Web + Figma"],
        links: [
          { label: "Live Demo", url: "https://artha-quest.vercel.app/", type: "live" },
          {
            label: "Figma Prototype",
            url: "https://www.figma.com/proto/lcPpi2ze5oqUXD1AJs5jVS/PROTOTYPE?node-id=634-3384&p=f&t=c4NhC1nByHvtSFml-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=634%3A3384&show-proto-sidebar=1",
            type: "figma",
          },
          { label: "GitHub", url: "https://github.com/Gunshi23/ArthaQuest-", type: "github" },
        ],
        accentGradient: "from-[#7D0827] via-[#590018] to-[#39000F]",
      },
    ],

    interfaceStudies: [
      {
        id: "wastify",
        title: "Wastify",
        subtitle: "AI Eco-Tech & Waste Sorting Concept",
        category: "UI / UX",
        tag: "PRODUCT UI · SUSTAINABILITY",
        badge: "Interface Study",
        screenshot: "project1.png",
        summary: "AI-powered waste sorting, reuse, and community exchange platform landing interface.",
        highlights: [
          "Crafted atmospheric hero composition with clear onboarding email capture and eco-tech visual direction.",
        ],
        stack: ["HTML5", "CSS3", "UI Design"],
        architectureNodes: ["Hero Visual", "Email Onboarding", "Community Exchange", "Sorting Flow"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
      {
        id: "wavrooza",
        title: "Wavrooza",
        subtitle: "E-Commerce Storefront Concept",
        category: "Full Stack",
        tag: "STOREFRONT · FRONTEND",
        badge: "Interface Study",
        screenshot: "project2.png",
        summary: "Warm editorial storefront concept showcasing curated leather bag collections.",
        highlights: [
          "Designed clean split-hero storefront with top navigation and collection call-to-action.",
        ],
        stack: ["HTML5", "CSS3", "Responsive Layout"],
        architectureNodes: ["Navigation Bar", "Featured Product", "Collection CTA", "Customer Proof"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
      {
        id: "budget-tracker",
        title: "Budget Tracker",
        subtitle: "Personal Finance Interface Concept",
        category: "Full Stack",
        tag: "FINTECH UI · DASHBOARD",
        badge: "Interface Study",
        screenshot: "project4.png",
        summary: "Personal expense tracking interface focused on accessible daily budgeting and analytics.",
        highlights: [
          "Structured navigation for login, expense entry, and financial dashboard tracking.",
        ],
        stack: ["HTML5", "CSS3", "JavaScript"],
        architectureNodes: ["Auth Entry", "Expense Form", "Analytics Preview", "Profile View"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
      {
        id: "usabilityhub-ui",
        title: "UsabilityHub UI",
        subtitle: "Responsive SaaS Landing Study",
        category: "UI / UX",
        tag: "RESPONSIVE · RECREATION",
        badge: "Interface Study",
        screenshot: "project6.png",
        summary: "Responsive landing page recreation exploring clean typographic hierarchy and multi-column sections.",
        highlights: [
          "Built pixel-accurate layout with announcement banner, split hero, and partner logos.",
        ],
        stack: ["HTML5", "CSS3", "Flexbox / Grid"],
        architectureNodes: ["Promo Banner", "Header Nav", "Split Hero", "Feature Blocks"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
      {
        id: "kalam-tribute",
        title: "APJ Abdul Kalam Tribute",
        subtitle: "Editorial Biography Page",
        category: "UI / UX",
        tag: "EDITORIAL · TRIBUTE",
        badge: "Interface Study",
        screenshot: "project3.png",
        summary: "Responsive editorial tribute page highlighting Dr. A.P.J. Abdul Kalam's life and timeline.",
        highlights: [
          "Balanced sticky portrait panel alongside readable biographical timeline sections.",
        ],
        stack: ["HTML5", "CSS3", "Typography"],
        architectureNodes: ["Quote Banner", "Portrait Panel", "Biography", "Life Timeline"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
      {
        id: "streaming-ui",
        title: "Streaming UI Study",
        subtitle: "Entertainment Landing Recreation",
        category: "UI / UX",
        tag: "LANDING PAGE · UI STUDY",
        badge: "Interface Study",
        screenshot: "project5.png",
        summary: "Dark-mode streaming platform landing page study with hero backdrop and email CTA flow.",
        highlights: [
          "Implemented overlay backdrop, language selector, and centered conversion form.",
        ],
        stack: ["HTML5", "CSS3", "Responsive UI"],
        architectureNodes: ["Backdrop Grid", "Top Controls", "Hero Copy", "Signup CTA"],
        links: [{ label: "GitHub", url: "https://github.com/Gunshi23", type: "github" }],
      },
    ],

    experience: [
      {
        role: "Full Stack Developer Intern",
        company: "Appsmediaz",
        companyUrl: "https://www.appsmediaz.com/",
        badge: "Internship · 3 Months",
        duration: "Jul 2026 – Oct 2026",
        location: "Hybrid",
        bullets: [
          "Completed a 3-month Full Stack Developer Internship in Hybrid mode (joining 28 July 2026).",
          "Completed assigned full-stack development tasks within agreed timelines while actively participating in scheduled project discussions.",
          "Submitted Daily Status Reports (DSR) to the reporting manager and upheld company, source-code, and client-data confidentiality standards.",
        ],
      },
      {
        role: "Full Stack Developer Intern",
        company: "LearnNex",
        badge: "Internship",
        duration: "Oct 2025 – Dec 2025",
        location: "Remote",
        bullets: [
          "Engineered responsive web modules end-to-end, improving page load performance by ~25% across core user flows.",
          "Refactored legacy UI components, cutting code duplication by ~30% and significantly improving long-term maintainability.",
          "Integrated REST APIs to strengthen frontend-backend communication pipelines and ensure production-grade data reliability.",
          "Shipped production-ready features every sprint in an Agile Scrum environment using Git-based CI/CD workflows.",
        ],
      },
    ],

    education: {
      degree: "B.Tech, Computer Science",
      institution: "ABES Engineering College (AKTU)",
      duration: "2023 – 2027",
      cgpa: "7.9",
      coursework: ["DSA", "DBMS", "OOP", "Operating Systems", "Computer Networks"],
    },

    skillCategories: [
      {
        title: "AI & Automation",
        description: "Multi-agent orchestration, LLM pipelines, and intelligent workflow engineering.",
        groups: [
          {
            label: "AI & Automation",
            items: [
              "AI Agents",
              "Agentic Workflows",
              "LLM Applications",
              "Prompt Engineering",
              "Workflow Orchestration",
              "n8n",
              "AI APIs",
              "Business Automation",
            ],
          },
        ],
      },
      {
        title: "Programming & Frameworks",
        description: "Core programming languages and responsive frontend architecture.",
        groups: [
          {
            label: "Programming",
            items: ["JavaScript", "Python", "SQL"],
          },
          {
            label: "Frontend",
            items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
          },
        ],
      },
      {
        title: "Backend & Databases",
        description: "Scalable API design, authentication flows, and relational/NoSQL data modeling.",
        groups: [
          {
            label: "Backend",
            items: ["Node.js", "Express.js", "REST APIs"],
          },
          {
            label: "Databases",
            items: ["MongoDB", "MySQL", "Firebase"],
          },
        ],
      },
      {
        title: "Tools & CS Fundamentals",
        description: "Version control, prototyping, deployment workflows, and computer science core.",
        groups: [
          {
            label: "Tools",
            items: ["Git", "GitHub", "Postman", "Vercel", "Figma", "Canva"],
          },
          {
            label: "CS Core",
            items: ["DSA", "DBMS", "OOP", "Operating Systems", "Computer Networks"],
          },
        ],
      },
    ],

    achievements: [
      {
        badge: "TOP 10%",
        title: "Smart India Hackathon",
        detail: "Ranked in the Top 10% for building ManAshray — a full-stack student mental wellness platform with JWT auth and peer forums.",
      },
      {
        badge: "FINALIST",
        title: "IIT Roorkee FinTech Hackathon",
        detail: "Selected as a Finalist for ArthaQuest — 10+ high-fidelity Figma screens & interactive gamified financial-literacy prototype.",
      },
      {
        badge: "TOP 20",
        title: "HCL GUVI Hackathon",
        detail: "Recognized among Top 20 teams for rapid end-to-end engineering and practical AI execution.",
      },
      {
        badge: "LEVEL 2",
        title: "Hacktoberfest Contributor",
        detail: "Active open-source contributor collaborating via Git workflows and production pull-request reviews.",
      },
    ],

    certifications: [
      { title: "Python Essentials I", issuer: "Cisco" },
      { title: "Fundamentals of Cybersecurity", issuer: "Cisco" },
      { title: "Building Apps with Google AI Studio", issuer: "GUVI" },
      { title: "Design Thinking", issuer: "Infosys Springboard" },
      { title: "Soft Skills", issuer: "IIT Kanpur NPTEL" },
    ],
  };
})();
