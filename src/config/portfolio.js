export const portfolioConfig = {
  personalInfo: {
    name: "Savanth Sanju",
    monogram: "SS",
    role: "Software Engineer",
    specialization: "Full-Stack, Backend & Cloud Infrastructure",
    degreeLine: "B.Tech IT, CUSAT · Class of 2028",
    location: "Kerala, India",
    availability: "Available for Software Engineering Roles & Freelance Builds",
    shortDescription:
      "Architecting production full-stack platforms across Django REST Framework, Next.js, TypeScript, and PostgreSQL — with hands-on ownership of AWS deployments, async Celery pipelines, and payment systems.",
    aboutText:
      "I am a B.Tech Information Technology undergraduate at Cochin University College of Engineering, Kuttanad (CUCEK – CUSAT) with end-to-end production engineering experience. From owning 180+ production commits across multi-portal platforms at Bloombloom Dreambiz to launching live commercial storefronts with Razorpay and DTDC integrations, I focus on reliable backend architecture, crisp interfaces, and measurable root-cause engineering.",
    resumes: {
      updated: "/resume/Savanth_Sanju_Updated.pdf",
      detailed: "/resume/Savanth_Sanju_Detailed.pdf",
    },
  },

  metrics: [
    { label: "Production Commits", value: "180+", detail: "Learner, college & admin portals" },
    { label: "Engineering Roles", value: "05", detail: "Production, freelance & QA internships" },
    { label: "Core Stack", value: "PY / TS", detail: "Django REST, Next.js 14 & PostgreSQL" },
    { label: "National Finalist", value: "Top 100", detail: "Out of 180,000+ at IIT Delhi" },
  ],

  experience: [
    {
      id: "bloombloom",
      index: "01",
      role: "Software Engineer – Platform, Backend & Infrastructure",
      type: "Part-Time",
      company: "Bloombloom Dreambiz Private Limited",
      location: "Kerala, India",
      period: "Sep 2026 – Present",
      summary:
        "End-to-end platform engineering across Django REST Framework, PostgreSQL, Next.js 14 (App Router), and TypeScript — shipping 180+ verified production commits across learner, college, and admin portals.",
      highlights: [
        {
          area: "Full-Stack Delivery",
          detail:
            "Owned production features across Python/DRF, PostgreSQL, Next.js 14 (App Router), and TypeScript spanning learner, college, and admin portals.",
        },
        {
          area: "Monetization & Payments",
          detail:
            "Integrated live Razorpay order creation with server-side HMAC signature verification for membership plans (/plans, /pricing, /campus-terms), internal coupons, QR check-in attendance gating, and paywall-gated portfolios.",
        },
        {
          area: "AI & Async Pipelines",
          detail:
            "Engineered an OpenAI-powered 4-step skill accumulation & Learning Credits engine (LearnerSkillPool) alongside asynchronous Celery, Celery Beat, and RabbitMQ workers for geospatial broadcasts and AWS SES alerts.",
        },
        {
          area: "Performance & RCA",
          detail:
            "Resolved critical N+1 query hangs on leaderboard APIs, repaired expired JWT 401/CSRF/CORS checkout errors, deduplicated program listings, and fixed Open Graph S3 presigned signature truncation via HTTP 302 redirects.",
        },
        {
          area: "Frontend & CMS",
          detail:
            "Delivered Figma-aligned UI overhauls (/communities, profile timelines, challenge 2-column splits) while isolating legacy global CSS !important overrides to prevent cross-route styling regressions.",
        },
        {
          area: "Cloud Ops & Security",
          detail:
            "Managed Linux AWS EC2 deployments behind Nginx, Gunicorn, Supervisor, and PM2; enforced private AWS S3 Presigned URLs and authored a 3-phase security hardening roadmap (Nginx bot drops, TLS 1.2/1.3, WAF, Fail2ban).",
        },
      ],
      stack: [
        "Django REST Framework",
        "Next.js 14",
        "TypeScript",
        "PostgreSQL",
        "Celery / RabbitMQ",
        "AWS EC2 / S3 / SES",
        "Razorpay",
        "OpenAI API",
      ],
    },
    {
      id: "saga-freelance",
      index: "02",
      role: "Lead Full-Stack Developer",
      type: "Freelance",
      company: "SAGA Jewellery (shopsaga.store)",
      location: "Kerala, India",
      period: "Nov 2025 – Present",
      summary:
        "Architected and launched a commercial jewellery e-commerce storefront with real-time catalog management, online payments, and automated logistics.",
      highlights: [
        {
          area: "Storefront Architecture",
          detail:
            "Built a responsive jewellery storefront using React.js, Tailwind CSS, and Figma-driven UI design with real-time catalog, cart, and order management backed by Firebase.",
        },
        {
          area: "Payments & Logistics",
          detail:
            "Integrated Razorpay payment verification workflows and DTDC shipping APIs for automated shipping label generation, order tracking, and checkout.",
        },
      ],
      stack: ["React.js", "Tailwind CSS", "Firebase", "Razorpay API", "DTDC API", "Figma"],
    },
    {
      id: "tech-masters",
      index: "03",
      role: "Software Testing Intern",
      type: "Internship",
      company: "Tech Masters",
      location: "Trivandrum, Kerala",
      period: "Jun 2026 – Jul 2026",
      summary:
        "Executed structured manual and functional QA testing across web modules across SDLC and STLC quality cycles.",
      highlights: [
        {
          area: "QA & Defect Verification",
          detail:
            "Designed and executed manual and functional test cases, documented reproducible defect reports, and validated fixes across SDLC and STLC cycles.",
        },
      ],
      stack: ["Manual QA", "Functional Testing", "SDLC / STLC", "Defect Tracking"],
    },
    {
      id: "ibm-skillsbuild",
      index: "04",
      role: "Project Intern – Generative AI & Multi-Agent Systems",
      type: "Remote Internship",
      company: "IBM SkillsBuild",
      location: "Remote",
      period: "Jul 2025 – Aug 2025",
      summary:
        "Completed technical sprints in Generative AI and Multi-Agent Systems, building collaborative AI integration prototypes.",
      highlights: [
        {
          area: "Multi-Agent Prototypes",
          detail:
            "Built collaborative mini-projects focused on structured prompt workflows, applied AI integration, and deployment concepts.",
        },
      ],
      stack: ["Generative AI", "Multi-Agent Systems", "Prompt Engineering"],
    },
    {
      id: "analyse-digital",
      index: "05",
      role: "Summer Intern – Digital Operations & SEO",
      type: "Internship",
      company: "Analyse Digital",
      location: "Trivandrum, Kerala",
      period: "May 2025 – Jun 2025",
      summary:
        "Supported technical SEO audits, search visibility improvements, content strategy, and campaign execution for client web properties.",
      highlights: [
        {
          area: "Technical SEO",
          detail:
            "Conducted technical SEO audits, on-page structure optimization, and digital campaign support across client sites.",
        },
      ],
      stack: ["Technical SEO", "Content Strategy", "Web Analytics"],
    },
  ],

  projects: [
    {
      id: 1,
      index: "01",
      name: "Savan Tracker",
      subtitle: "AI-Powered Personal Finance & Task Manager",
      year: "2025",
      category: "Full-Stack / AI",
      description:
        "Full-stack personal finance and productivity dashboard integrating customizable weekly budgets, spending analytics, and task workflows with relational PostgreSQL persistence.",
      highlights: [
        "Implemented secure authentication via Supabase Auth and relational PostgreSQL data modeling.",
        "Built responsive budget allocation, expense tracking, and Gemini AI insights inside Next.js App Router.",
      ],
      tech: ["Next.js", "Supabase", "Gemini AI", "Tailwind CSS", "PostgreSQL"],
      link: "https://github.com/savanthsan/savan-tracker",
      demoLink: "https://savan-tracker-1.onrender.com/",
    },
    {
      id: 2,
      index: "02",
      name: "SAGA Jewellery",
      subtitle: "Production E-Commerce Storefront",
      year: "2025",
      category: "E-Commerce",
      description:
        "Live commercial jewellery storefront supporting real-time product catalog management, shopping cart state, verified online checkout, and automated courier shipping labels.",
      highlights: [
        "Architected responsive catalog and checkout flows in React.js and Tailwind CSS backed by Firebase.",
        "Integrated Razorpay payment verification alongside DTDC APIs for automated label generation and shipment tracking.",
      ],
      tech: ["React.js", "Firebase", "Razorpay API", "DTDC API", "Tailwind CSS", "Figma"],
      link: "https://github.com/savanthsan/saga",
      demoLink: "https://shopsaga.store",
    },
    {
      id: 3,
      index: "03",
      name: "Airline Management System",
      subtitle: "Cloud-Ready Role-Based Operations Platform",
      year: "2025",
      category: "Backend / Systems",
      description:
        "Refactored legacy procedural PHP into a modular Object-Oriented architecture with dynamic autoloading, normalized MySQL schemas, and 5-tier Role-Based Access Control.",
      highlights: [
        "Structured reusable OOP classes and UML-aligned database schemas for flight scheduling and passenger operations.",
        "Implemented strict RBAC across Administrators, Passengers, Pilots, Flight Hostesses, and Ground Staff.",
      ],
      tech: ["PHP (OOP)", "MySQL", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
      link: "https://github.com/savanthsan/Airline",
      demoLink: null,
    },
    {
      id: 4,
      index: "04",
      name: "CloudCast India",
      subtitle: "Satellite Cloud Motion Prediction",
      year: "2025",
      category: "Computer Vision / AI",
      description:
        "Full-stack meteorological motion prediction application computing optical flow vectors and forecasting upcoming satellite frames on INSAT-3D/3DR imagery.",
      highlights: [
        "Processed geostationary satellite sequences using OpenCV Dense Optical Flow (Farneback) inside a FastAPI service.",
        "Served predictions through a Next.js and Tailwind CSS interface backed by Python and SQLite.",
      ],
      tech: ["Next.js", "FastAPI", "OpenCV", "Python", "SQLite", "Tailwind CSS"],
      link: "https://github.com/savanthsan/CloudCast-India",
      demoLink: "https://cloud-cast-india.vercel.app/",
    },
  ],

  skillGroups: [
    {
      code: "01",
      title: "Programming Languages",
      items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "C", "C++", "PHP", "HTML5", "CSS3"],
    },
    {
      code: "02",
      title: "Backend & Distributed Systems",
      items: [
        "Django (5.x)",
        "Django REST Framework",
        "FastAPI",
        "Node.js",
        "RESTful APIs",
        "Celery",
        "Celery Beat",
        "RabbitMQ",
        "Gunicorn",
        "Swagger / OpenAPI",
      ],
    },
    {
      code: "03",
      title: "Frontend Architecture",
      items: [
        "Next.js 14 (App Router, SSR/CSR)",
        "React.js",
        "Tailwind CSS",
        "Bootstrap",
        "Responsive Design",
        "Figma-to-Code",
      ],
    },
    {
      code: "04",
      title: "Databases & Cloud Infrastructure",
      items: [
        "PostgreSQL",
        "MySQL",
        "AWS EC2",
        "AWS S3",
        "AWS RDS / Aurora",
        "AWS SES",
        "Linux (Ubuntu)",
        "Nginx",
        "Supervisor",
        "PM2",
        "Firebase",
        "Supabase",
        "Vercel",
        "Render",
      ],
    },
    {
      code: "05",
      title: "AI, Security & Payment APIs",
      items: [
        "OpenAI API",
        "Google Gemini AI",
        "U-Net",
        "OpenCV",
        "JWT (SimpleJWT)",
        "Session / CSRF / CORS",
        "RBAC",
        "API Rate Throttling",
        "Razorpay API",
        "DTDC API",
      ],
    },
    {
      code: "06",
      title: "Tools & Engineering Practices",
      items: [
        "Git",
        "GitHub",
        "Bitbucket",
        "Postman",
        "Figma",
        "Data Structures & Algorithms",
        "OOP",
        "DBMS",
        "UML",
        "SDLC / STLC",
        "Manual QA & Testing",
      ],
    },
  ],

  education: [
    {
      period: "2024 – Present (2028)",
      degree: "Bachelor of Technology (B.Tech) in Information Technology",
      institution: "Cochin University College of Engineering, Kuttanad (CUCEK) – CUSAT",
      location: "Kerala, India",
      detail:
        "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Software Engineering.",
    },
    {
      period: "2022 – 2024",
      degree: "Higher Secondary Education (Computer Science & Mathematics)",
      institution: "Sree Narayana Central School, Mavelikkara",
      location: "Kerala, India",
      detail: "Aggregate Score: 89% (Computer Science & Mathematics stream).",
    },
  ],

  achievements: [
    {
      id: 1,
      year: "Nov 2023",
      title: "Top 100 Finalist – Youth Ideathon 2023",
      organization: "ThinkStartup, CBSE, MEPSC & IIT Delhi",
      description:
        "Selected among Top 100 teams nationwide out of 180,000+ participants; qualified for the Grand Finale at IIT Delhi to present a technology solution before an expert national panel.",
      credentialLink: "https://portal.itscredible.com/qr/346591335906?src=qr",
    },
    {
      id: 2,
      year: "Sep 2022",
      title: "District Level Winner – Kerala State Biodiversity Congress",
      organization: "Kerala State Biodiversity Board",
      description:
        "Secured 1st Place at the District Level presentation competition and represented the district at the State Level in environmental sustainability research.",
      credentialLink: null,
    },
  ],

  contact: {
    email: "savanths408@gmail.com",
    phone: "+91 80785 96610",
    github: "https://github.com/savanthsan",
    githubHandle: "github.com/savanthsan",
    linkedin: "https://linkedin.com/in/savanthsanju",
    linkedinHandle: "linkedin.com/in/savanthsanju",
  },
};
