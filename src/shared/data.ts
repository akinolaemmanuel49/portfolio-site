import type { Skill, Experience, Project, Developer } from "./types";

export const developer: Developer = {
  name: "Akinola Abiodun E.",
  description:
    "Backend-focused software engineer specializing in secure, scalable systems in Go, Python, and TypeScript. Experienced in cross-border fintech infrastructure (FX, KYC/AML, treasury), multi-tenant architectures, and zero-knowledge security, with a focus on clarity, maintainability, and measurable impact.",
  github: "https://github.com/akinolaemmanuel49",
  linkedin: "https://www.linkedin.com/in/akinola-emmanuel/",
  email: "akinolaemmanuel49@gmail.com",
};

export const tagline =
  "Backend-first full-stack developer building clean, scalable systems for real-world use.";

export const categoryOrder = [
  "Language",
  "Frontend",
  "Backend",
  "Cloud/Devops",
  "Database",
  "Version Control",
  "CI/CD",
];

export const skills: Skill[] = [
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "Go", category: "Language" },
  { name: "SQL", category: "Language", icon: "/assets/icons/SQL.svg" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "AWS", category: "Cloud/Devops" },
  { name: "Docker", category: "Cloud/Devops" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database", icon: "/assets/icons/Redis.svg" },
  { name: "FastAPI", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "Django", category: "Backend" },
  { name: "Fiber", category: "Backend" },
  { name: "Gin", category: "Backend" },
  { name: "Chi", category: "Backend", icon: "/assets/icons/Chi.svg" },
  { name: "Git", category: "Version Control" },
  { name: "GitHub", category: "Version Control" },
  { name: "GitHub Actions", category: "CI/CD" },
  { name: "CodeQL", category: "CI/CD" },
];

export const experiences: Experience[] = [
  {
    title: "Backend Engineer",
    company: "Omits Financial & Technology Inc.",
    period: "November, 2026 - Present",
    description:
      "Building and maintaining production Go microservices supporting a single cross-border FX and payments product across mobile, compliance, and treasury operations.",
    achievements: [
      {
        product: "Omits",
        url: "https://myomits.com",
        points: [
          "Integrated VOVE ID alongside Persona for unified KYC, KYB, programmatic AML screening, BVN fallback, and runtime partner kill switches across Go services.",
          "Built tier-aware FX rate pricing, same-currency transfer fee/limit configuration, and Korapay as a 3rd-tier NGN bank payout fallback.",
          "Engineered treasury balance monitoring with role-based funding alert delivery and multi-currency reconciliation exports (JSON, CSV, XLSX).",
          "Maintained evolving RBAC authorization matrices, Request-for-Approval (four-eyes principle) and rollback workflows, and PostgreSQL schema migrations.",
          "Established GitHub Actions CI/CD and security pipelines (golangci-lint, race/integration tests, govulncheck, gosec, gitleaks, CodeQL, and SQL migration checks).",
        ],
      },
    ],
  },
  {
    title: "Full Stack Web Developer",
    company: "ZirroHQ",
    period: "August, 2025 - January, 2026",
    description:
      "Implemented and maintained features for a scalable SaaS e-commerce platform, focusing on performance optimization and backend efficiency.",
    achievements: [
      {
        product: "Zirro",
        url: "https://zirro.app",
        points: [
          "Developed and maintained a comprehensive SaaS platform that streamlines business operations, from retail inventory management to client-facing storefronts.",
          "Implemented new features, resolved bugs, and optimized backend performance with emphasis on Go concurrency, enhancing responsiveness and overall efficiency.",
          "Built full-stack solutions using MongoDB, Go (Fiber) backend, and React + TypeScript frontend.",
        ],
      },
    ],
  },
  {
    title: "Full Stack Web Developer",
    company: "UnboxdHQ",
    period: "February, 2025 - August, 2025",
    description:
      "Implemented and maintained features across two core products, delivering improvements in performance and user experience.",
    achievements: [
      {
        product: "Weddn",
        url: "https://www.weddn.co/",
        points: [
          "Enhanced the LoveWall feature by implementing video status functionality using Cloudflare Streams, resulting in higher user engagement.",
          "Optimized back-office query performance by implementing pre-calculated documents, reducing processing time from 3–8 minutes to 10–50 seconds.",
          "Delivered full-stack development using MongoDB, Go (Fiber), and React + TypeScript.",
        ],
      },
      {
        product: "Unboxd",
        url: "https://unboxd.co",
        points: [
          "Fixed critical bugs and optimized image rendering workflows, significantly improving frontend performance and user experience.",
          "Ensured platform stability and reliable delivery of media content.",
          "Developed features using MongoDB, Go (Fiber) backend, and React + TypeScript frontend.",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Ọjà – Multi-Tenant E-Commerce Platform",
    subtitle: "Multi-Tenant Commerce Monorepo",
    description:
      "A full-stack multi-tenant e-commerce monorepo with Postgres Row-Level Security (RLS) isolation, Storefront Studio v2 (drag-and-drop WYSIWYG designer with dynamic custom pages), Paystack checkout and multi-tier SaaS subscriptions with backend quota enforcement, HTTP-only session auth, and a hand-written SQL FastAPI backend.",
    sides: [
      {
        name: "Admin Dashboard",
        summary:
          "SaaS dashboard with Storefront Studio v2, catalog & bulk assignment, order management, SEO, RBAC, Ctrl+K palette, and subscription billing.",
        appUrl: "https://oja-app.onrender.com",
      },
      {
        name: "Public Storefront",
        summary:
          "Dynamic tenant store renderer with subdomain/path routing, custom pages, guest cart persistence, Paystack checkout, and order history.",
        appUrl: "https://oja-storefront.onrender.com",
      },
    ],
    tech: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "PostgreSQL (RLS)",
      "Alembic",
      "Paystack",
      "HTTP-only Sessions",
      "Multi-Tenancy",
    ],
    image: "/assets/projects/oja/admin/studio.jpg",
    images: [
      {
        src: "/assets/projects/oja/admin/studio.jpg",
        caption: "Storefront Studio v2",
        group: "Admin",
      },
      {
        src: "/assets/projects/oja/admin/dashboard.jpg",
        caption: "Dashboard & Quotas",
        group: "Admin",
      },
      {
        src: "/assets/projects/oja/admin/products.png",
        caption: "Storefront Products",
        group: "Admin",
      },
      {
        src: "/assets/projects/oja/storefront/home.jpg",
        caption: "Storefront Home",
        group: "Storefront",
      },
      {
        src: "/assets/projects/oja/storefront/catalog.jpg",
        caption: "Catalog & Filters",
        group: "Storefront",
      },
      {
        src: "/assets/projects/oja/storefront/cart.jpg",
        caption: "Cart & Checkout",
        group: "Storefront",
      },
    ],
    apiUrl: "https://oja-backend-1oin.onrender.com",
    githubUrl: "https://github.com/akinolaemmanuel49/oja",
    // demoUrl: "https://youtu.be/awMucg0w7Ag",
  },
  {
    title: "LockKeep",
    subtitle: "Self-Hosted Secrets Manager",
    description:
      "A self-hosted secrets manager built as two products sharing one cryptographic core and Go/MongoDB backend architecture, complete with a browser extension and composite GitHub Action for CI secret injection.",
    sides: [
      {
        name: "Personal",
        summary:
          "Zero-knowledge password & credential vault (web app + MV3 browser extension) with client-side Argon2id and AES-256-GCM encryption.",
        appUrl: "https://lockkeep-personal.vercel.app",
        apiUrl: "https://lockkeep-personal-api.onrender.com",
      },
      {
        name: "Organizations",
        summary:
          "Shared team vault with RBAC, projects, HashiCorp-KV-style versioned secret paths (HKDF-SHA256 + AES-256-GCM), and audit trails.",
        appUrl: "https://lockkeep-org.vercel.app",
        apiUrl: "https://lockkeep-org-api.onrender.com",
      },
    ],
    tech: [
      "Go",
      "Gin",
      "MongoDB",
      "React",
      "TypeScript",
      "WXT (MV3)",
      "Argon2id",
      "AES-256-GCM",
      "HKDF-SHA256",
      "JWT Auth",
      "Docker",
    ],
    image: "/assets/projects/lockkeep/personal/vault.png",
    images: [
      {
        src: "/assets/projects/lockkeep/personal/vault.png",
        caption: "Encrypted Vault",
        group: "Personal",
      },
      {
        src: "/assets/projects/lockkeep/personal/signin.jpg",
        caption: "Sign In & Overview",
        group: "Personal",
      },
      {
        src: "/assets/projects/lockkeep/personal/vault-locked.png",
        caption: "Master Password & Extension",
        group: "Personal",
      },
      {
        src: "/assets/projects/lockkeep/org/secrets.png",
        caption: "Versioned Secret Paths",
        group: "Organizations",
      },
      {
        src: "/assets/projects/lockkeep/org/signin.jpg",
        caption: "Sign In & Overview",
        group: "Organizations",
      },
      {
        src: "/assets/projects/lockkeep/org/audit-log.png",
        caption: "Audit Log",
        group: "Organizations",
      },
      {
        src: "/assets/projects/lockkeep/org/projects.png",
        caption: "Organization Projects",
        group: "Organizations",
      },
      {
        src: "/assets/projects/lockkeep/org/settings.png",
        caption: "Organization Settings",
        group: "Organizations",
      },
    ],
    githubUrl: "https://github.com/akinolaemmanuel49/lockkeep",
  },
];
