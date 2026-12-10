export const profile = {
  name: "Mina Emad Al-Shahat",
  title: "Back-end Developer",
  location: "Sonbat, Al-Gharbeyah, Egypt",
  birthDate: "23 April 1998",
  email: "mina899432@gmail.com",
  phone: "+201273530486",
  whatsapp: "https://wa.me/201273530486",
  github: "https://github.com/Mina-Emad234",
  linkedin: "https://www.linkedin.com/in/mina-emad-2514a2243",
  summary: "Results-oriented Backend Software Engineer with 4+ years of experience building reliable, high-scale systems and AI-powered solutions within dynamic startup environments. Proven track record in architecting distributed backends, polyglot services, and production RAG/LLM workflows from the ground up using Node.js, Go, and Laravel. Expert in designing resilient APIs, optimizing database performance (PostgreSQL, Redis), and implementing event-driven messaging for graceful failure recovery. Focused on Clean Architecture and thoughtful engineering trade-offs to deliver maintainable, intelligent software that scales with business growth.",
  education: {
    degree: "Bachelor of Business Information System",
    institution: "Faculty of Commerce, Tanta University",
    date: "June 2020",
    description: "Specialized in Web Programming and participated in the Ministry of Communications' youth qualification initiative."
  },
  skills: {
    // What I build with
    backend: ["PHP", "Laravel", "TypeScript", "Express.js", "Nest.js"],

    // Where data lives, and how it stays fast
    data: ["PostgreSQL", "MySQL", "MongoDB", "Redis (Caching)"],

    // How I think: this is the engineering value
    engineering: [
      "System Design",
      "Domain-Driven Design",
      "SOLID & Design Patterns",
      "RESTful APIs",
      "Microservices (RabbitMQ)",
      "Multitenancy",
      "Third-party Integrations"
    ],

    // How I make it trustworthy in production
    delivery: [
      "Unit & Feature Testing",
      "CI/CD (GitHub Actions)",
      "Docker",
      "AWS"
    ],

    frontend: ["HTML", "CSS", "JavaScript", "jQuery", "Vue.js", "Livewire", "Tailwind CSS", "Bootstrap"]
  },
  softSkills: [
    "Clear and concise communication",
    "Collaborative and team-oriented player with a strong work ethic and a commitment to helping others succeed",
    "Creative thinker and problem solver with a proven track record of developing and implementing innovative solutions",
    "Eager to take on new challenges and learn new technologies",
    "Effective researcher and continuous learner with a passion for staying up-to-date on the latest trends and developments in the field"
  ],
  experience: [
    {
      role: "Backend Mastery Program",
      company: "Catalyst",
      location: "Cairo, Egypt (Remote)",
      period: "04/2026 – Present",
      summary: "Focused on bridging theoretical systems design with production-grade implementation:",
      achievements: [
        "Distributed Systems & Messaging: Architected event-driven microservices using the Transactional Outbox pattern, RabbitMQ, and Redis Pub/Sub to ensure message reliability, idempotency, and fault tolerance.",
        "Database & Performance Optimization: Mastered advanced indexing, query optimization, and caching strategies across relational (PostgreSQL/MySQL) and NoSQL (MongoDB/Redis) databases to prevent bottlenecks like N+1 queries and cache stampedes.",
        "Clean Architecture & Code Quality: Applied SOLID principles, pragmatic Clean Architecture, and comprehensive automated testing (Jest) to build maintainable, high-confidence codebases.",
        "Capstone Execution: Designed and built QuickBite, a multi-service backend system handling real-time order dispatch, geospatial agent matching, and asynchronous analytics."
      ]
    },
    {
      role: "Backend Developer",
      company: "JoLife for Information Technology",
      location: "Remote",
      period: "11/2024 – 01/2026",
      achievements: [
        "Architected modular backend systems applying Clean Architecture and SOLID principles to decouple business logic and streamline team collaboration across features.",
        "Designed and optimized scalable RESTful APIs and relational database queries, improving response times and server throughput under production workloads.",
        "Built maintainable, well-structured services with clear boundaries and reliable error handling to support long-term product scalability."
      ]
    },
    {
      role: "Backend Developer",
      company: "DCC - السحابة الرقمية",
      location: "Iraq (Remote)",
      period: "11/2023 – 09/2024",
      achievements: [
        "Developed and maintained scalable backend features and third-party service integrations across production applications.",
        "Automated deployments and code quality checks using CI/CD pipelines, reducing release friction and accelerating bug resolution times.",
        "Monitored system performance and stabilized production workflows on cloud/VPS environments to ensure high availability and consistent reliability."
      ]
    },
    {
      role: "Back End Developer",
      company: "نستطيع - We Can",
      location: "Amman, Jordan (Remote)",
      period: "10/2022 – 11/2023",
      achievements: [
        "Translated complex business requirements into clear technical specifications and backend architectures across 10+ client projects.",
        "Collaborated within Agile workflows with product, frontend, and mobile teams to deliver consistent APIs and boost sprint completion rates.",
        "Implemented reliable backend integrations and data workflows designed for maintainability and smooth handoffs across distributed teams."
      ]
    }
  ],
  projects: [
    {
      name: "QuickBite",
      type: "Microservices Food Delivery",
      tech: "Node.js, TypeScript, Go (chi), Express 5, PostgreSQL (PostGIS & Sharding), MongoDB, Redis, RabbitMQ, Socket.IO, Transactional Outbox, AWS S3, Docker",
      services: [
        { name: "Core Service", github: "https://github.com/Mina-Emad234/quickbite-core" },
        { name: "Order Service", github: "https://github.com/Mina-Emad234/quickbite-order" },
        { name: "Analytics Service", github: "https://github.com/Mina-Emad234/quickbite-analytics" }
      ]
    },
    {
      name: "Amri",
      tech: "Express.js, Firebase, Socet.io, PostgreSQL",
      app: "https://play.google.com/store/apps/details?id=com.amri.app.amri&pcampaignid=web_share",
      type: "Beauty Services"
    },
    { 
      name: "Lockey", 
      // dashboard: "https://admin.lokeyapp.com/admin/login", 
      app: "https://play.google.com/store/apps/details?id=com.lokey.wecan",
      type: "Application & Dashboard"
    },
    { name: "Wecan.jo", website: "https://wecan.jo", type: "Corporate" },
    { name: "Fihaa", website: "https://alfaihascientific.com/main", type: "Corporate" },
    {
      name: "WayToDoctor",
      tech: "Laravel, SMS Service",
      // dashboard: "https://wa.com/admin/public/admin/dashboard",
      userApp: "https://play.google.com/store/apps/details?id=com.waytodoctors.wecan",
      doctorApp: "https://play.google.com/store/apps/details?id=com.waytodoctorsdoctor.wecan",
      type: "Medical"
    },
    {
        name: "GoldenCard",
        tech: "Laravel, Cpanel, Mailgun, Firebase, Cron job",
        website: "https://goldencard.com.jo/en",
        app: "https://play.google.com/store/apps/details?id=com.goldencard.wecan&pli=1",
        type: "Utility Card"
    },
    {
        name: "JordanStartsHere",
        tech: "Laravel, Cpanel, Mailgun, Firebase",
        app: "https://play.google.com/store/apps/details?id=com.jordanstartshere.wecan",
        type: "Community/Tourism"
    },
    {
        name: "Minutto",
        tech: "Laravel, Firebase",
        // website: "https://minutto.net",
        app: "https://play.google.com/store/apps/details?id=com.minuttoapp.wecan",
        type: "HR"
    },
    {
        name: "ESTOREIRAQ",
        tech: "Laravel, SMS (Info pep), Cron job",
        website: "https://www.estore.iq",
        // hrWebsite: "https://estoreiraq.in",
        type: "E-commerce"
    },
    {
        name: "EA-Score",
        tech: "Laravel, Firebase, Cron job, Sportmonks APIs",
        // dashboard: "https://dash.eascore.io/admin/login",
        app: "https://play.google.com/store/apps/details?id=com.eascore.wecan",
        type: "Sports"
    },
    {
        name: "WECANARABIA",
        tech: "PHP, Montypay Payment",
        website: "https://wecanarabia.com",
        type: "Corporate"
    },
    {
        name: "DOVERIFYIT",
        tech: "Laravel, MailService, WhatsappService",
        website: "https://api.doverifyit.com/ar/dash/login",
        type: "OTP Verification API Service"
    },
    {
        name: "RUBIX",
        tech: "Laravel, Filament, Livewire, Tailwind",
        webApp: "https://task-off.codenzia.com",
        type: "Management"
    },
    {
        name: "Basedash",
        tech: "Laravel, Filament, Livewire, Tailwind",
        webApp: "https://base.codenzia.com/admin/login",
        type: "Admin Dashboard"
    },
    {
        name: "EIMTITHAL",
        tech: "Laravel, Filament, Livewire, Tailwind",
        // webApp: "https://app.eimtithal.com/app/login",
        app: "https://play.google.com/store/apps/details?id=com.imtithal.wecan",
        type: "Compliance"
    },
    {
        name: "NOUR ALQABAS",
        tech: "Laravel, Filament, Livewire, Tailwind, Wasabi Integration",
        webApp: "https://nouralqabas.edu.jo",
        type: "LMS"
    },
    {
        name: "SMART TAQWA",
        tech: "Laravel, Filament, Firebase",
        app: "https://play.google.com/store/apps/details?id=com.Taqwa.Taqwa.App.taqwa&pcampaignid=web_share",
        type: "LMS"
    },
    {
        name: "CAKESHOP",
        tech: "Laravel, Filament, Firebase",
        webApp: "https://cakeshopco.com/",
        app: "https://play.google.com/store/apps/details?id=com.mozaic.www.cakeshop&pcampaignid=web_share",
        type: "E-commerce"
    },
    {
        name: "BUYINGREWARDS",
        tech: "Laravel, Filament, Cashpro & Fedex APIs, Laravel Reverb, Firebase",
        webApp: "https://buyingrewards.com/",
        type: "E-commerce Platform"
    },
    { name: "Takkeh", status: "Not Deployed yet", type: "Full Stack" },
    {
      name: "Bright-life",
      // dashboard: "https://api.brightlifeapp.com/public/admin/login",
      // userApp: "https://play.google.com/store/apps/details?id=com.brightlife.wecan",
      // providerApp: "https://play.google.com/store/apps/details?id=com.bright_life_providers.wecan",
      type: "E-commerce / Service"
    },
    {
      name: "Yalla-mzzad",
      // dashboard: "https://yallamzad.com/admin/public/admin/dashboard",
      // app: "https://play.google.com/store/apps/details?id=com.yallamazad.wecan.yallamazad",
      type: "Auction App"
    },
    {
        name: "GHRAFY",
        tech: "Laravel, SMS (Info pep)",
        // website: "https://ghrafy.com/en",
        // dashboard: "https://admin.ghrafy.com",
        type: "E-commerce"
    },
    {
        name: "HISELL",
        // tech: "Laravel, Paytabs Payment",
        // website: "https://hisell.co/login",
        type: "Marketplace"
    },
    {
        name: "CODATA",
        tech: "Laravel, MailService",
        // website: "https://codata.cc",
        // admin: "https://admin.codata.cc/login",
        type: "Information Tech"
    },
    {
        name: "ALMUSAED",
        tech: "Laravel, MailService, WhatsappService, Zoom Integration",
        // admin: "http://almosaaed.com/en/admin/login",
        // professorDashboard: "https://almosaaed.com/en/professor/login",
        // app: "https://play.google.com/store/apps/details?id=com.almusaed.wecan",
        type: "LMS"
    }
  ],
  internshipProjects: [
    { name: "E-commerce-PHP", tech: "Native PHP, MVC, Hyper pay", github: "https://github.com/Mina-Emad234/E-commerce-PHP" },
    { name: "E-commerce-Laravel", tech: "Laravel, Multitenancy, MyFatoorah, Repository Pattern", github: "https://github.com/Mina-Emad234/E-commerce-Laravel" },
    { name: "comments-api", tech: "Native PHP, JWT", github: "https://github.com/Mina-Emad234/comments_api" },
    { name: "Blog", tech: "CodeIgniter", github: "https://github.com/Mina-Emad234/Blog" },
    { name: "CI4_comments_api", tech: "CodeIgniter, JWT", github: "https://github.com/Mina-Emad234/CI4_comments_api" },
    { name: "Ghran", tech: "Laravel, MyFatoorah, Google Recaptcha v3, Sanctum", github: "https://github.com/Mina-Emad234/Ghran" },
    { name: "Traders", tech: "Laravel, Multitenancy, Multiple Databases", github: "https://github.com/Mina-Emad234/Traders" },
    { name: "livewire-task-list", tech: "Laravel Livewire", github: "https://github.com/Mina-Emad234/livewire-task-list" },
    { name: "Blog-vue-Laravel", tech: "Laravel, Vue, Docker, Pusher", github: "https://github.com/Mina-Emad234/Blog-vue-laravel" },
    { name: "CHATAPP", tech: "Laravel Echo, Pusher", github: "https://github.com/Mina-Emad234/chat" },
    { name: "SOPIFY", tech: "Laravel, Shopify API", github: "https://github.com/Mina-Emad234/sellenvollc-task" }
  ]
};
