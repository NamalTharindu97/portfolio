export const portfolio = {
  name: "Namal Tharindu",
  initials: "NT",
  role: "Software Engineer",
  location: "Colombo, Sri Lanka",
  email: "NamalA701997@gmail.com",
  availability: "Open to remote international opportunities",
  profileImage: "/images/profile-photo.webp",
  resumeUrl: "/Namal-Tharindu-Software-Engineer-Resume.pdf" as string | null,
  social: {
    github: "https://github.com/NamalTharindu97",
    linkedin: "https://linkedin.com/in/namal-tharindu-b87597216",
  },
  highlights: [
    { value: "3+", label: "Years in software engineering" },
    { value: "Full stack", label: "Frontend to infrastructure" },
    { value: "Production", label: "Delivery, support and reliability" },
    { value: "BSc (Hons)", label: "Software Engineering, SLIIT" },
  ],
  primaryStack: [
    "React",
    "TypeScript",
    "Go",
    "Java",
    "Spring Boot",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
    "AWS",
  ],
  additionalStack: [
    "Next.js",
    "Flutter",
    "PHP / Yii2",
    "MySQL",
    "MongoDB",
    "Erlang",
    "Keycloak",
    "Jenkins",
    "Playwright",
    "OpenTelemetry",
  ],
  capabilities: [
    {
      number: "01",
      title: "Full-Stack Development",
      description:
        "Complete applications spanning responsive interfaces, backend services, data stores, authentication, testing and deployment.",
      tools: ["React", "Next.js", "TypeScript", "Node.js", "Flutter"],
    },
    {
      number: "02",
      title: "Backend & API Engineering",
      description:
        "REST APIs, integrations, business workflows and reliable services designed around clear contracts and maintainable boundaries.",
      tools: ["Go", "Java", "Spring Boot", "PostgreSQL", "Redis"],
    },
    {
      number: "03",
      title: "Cloud & Delivery",
      description:
        "Repeatable build and release workflows using containers, automated pipelines and production-focused AWS infrastructure.",
      tools: ["AWS", "Docker", "GitHub Actions", "Jenkins", "Linux"],
    },
    {
      number: "04",
      title: "Production Reliability",
      description:
        "Root-cause analysis across applications, APIs, databases and infrastructure using logs, traces and controlled testing.",
      tools: ["CloudWatch", "AWS X-Ray", "OpenTelemetry", "SQL", "Postman"],
    },
  ],
  experience: {
    company: "OMOBIO (Pvt) Ltd.",
    role: "Associate Software Engineer",
    period: "June 2023 - Present",
    location: "Colombo, Sri Lanka",
    summary:
      "Developing, maintaining and supporting software platforms used by telecom and enterprise customers, from web interfaces and APIs to cloud deployments and production diagnosis.",
    areas: [
      "Build React micro-frontends, reusable components and shared frontend modules.",
      "Develop services and integrations with Java, Spring Boot, Go, Node.js, PHP/Yii2 and SQL.",
      "Implement OAuth 2.0, OpenID Connect, Keycloak, RBAC and multi-tenant application features.",
      "Improve query performance, caching strategies and data-processing workflows.",
      "Create Docker and GitHub Actions workflows for testing, packaging and release automation.",
      "Diagnose production issues through logs, traces, API responses, SQL queries and source analysis.",
    ],
  },
  project: {
    name: "NomNom LK",
    eyebrow: "Independent product / In development",
    description:
      "A full-stack food offers platform designed to help people discover restaurant promotions across Sri Lanka.",
    detail:
      "I am independently planning and building the product across mobile, administration, backend, data, caching, authentication, testing and delivery.",
    stack: ["Flutter", "Next.js", "Go", "PostgreSQL", "Redis", "Docker"],
    features: [
      "Offer and restaurant discovery",
      "Search and favourites",
      "Role-based administration",
      "Restaurant and category management",
      "Analytics and reporting",
      "Validated REST API workflows",
    ],
    github: "https://github.com/NamalTharindu97/nomnom-lk",
    live: "https://admin.nomnomlk.com",
    images: [
      "/images/nomnom/admin.webp",
      "/images/nomnom/mobile.webp",
    ],
  },
  principles: [
    {
      title: "Maintainable by design",
      text: "Modular boundaries, reusable components and readable code that teams can safely extend.",
    },
    {
      title: "Test the behaviour",
      text: "Unit, integration, API and end-to-end checks focused on reducing regression risk.",
    },
    {
      title: "Investigate methodically",
      text: "Logs, traces, queries and controlled experiments used to move from symptoms to root cause.",
    },
    {
      title: "Automate delivery",
      text: "Repeatable pipelines for testing, packaging, deployment and post-release verification.",
    },
  ],
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://namaltharindu.dev";
