// ─────────────────────────────────────────────────────────────
// Single source of truth for all site content.
// To update the site, edit this file only — every section renders from it.
// See docs/UPDATING.md for the update checklist.
// ─────────────────────────────────────────────────────────────

export const lastUpdated = "January 2027";

export const profile = {
  firstName: "Nikhil",
  lastName: "Kotta",
  // Short line under the name in the sidebar
  sidebarRole: "Software Engineer · SE / FDE",
  status: "Open to SE / FDE roles",
  // <title> and meta description
  metaTitle: "Nikhil Kotta — Software Engineer | Solutions & Forward Deployed Engineering",
  metaDescription:
    "Software Engineer II at JPMorgan Chase, previously Fiserv. Fintech engineer moving into Solutions / Forward Deployed Engineering roles in New York. AWS Certified.",
  footerNote: "Open to SE / FDE roles · NYC",
};

export const hero = {
  // Line under the name: who he is right now
  intro: "Software Engineer II at JPMorgan Chase, previously four years at Fiserv. Looking for Solutions and Forward Deployed Engineering roles in New York.",
  // Main headline (the h1)
  headline: "Full-stack software engineer building production applications in financial services.",
  // One proof line, taken from the resume. Keep it truthful to resume-current.md.
  proof: [
    { text: "At JPMorgan Chase I built role-based access for the " },
    { text: "customer-verification step that 50+ call specialists complete", strong: true },
    {
      text:
        " before reaching account data. I gathered requirements with a product manager and the specialists themselves, then demoed each user scenario to business stakeholders.",
    },
  ],
  resume: { label: "Download resume", href: "/Nikhil_Kotta_Resume.pdf", fileName: "Nikhil_Kotta_Resume.pdf" },
  projectsCta: { label: "See projects", href: "#projects" },
};

export const about = {
  paragraphs: [
    [
      { text: "Software engineer at " },
      { text: "JPMorgan Chase", strong: true },
      {
        text:
          ", and before that four years at Fiserv (intern to full-time engineer), one of the world's largest fintech companies. I've worked across the full stack — frontend dashboards, backend APIs, cloud deployments, and everything in between.",
      },
    ],
    [
      {
        text:
          "At Fiserv I built tools engineering teams relied on, managed real-time data pipelines, and kept production healthy across ",
      },
      { text: "20 CI/CD pipelines", strong: true },
      {
        text:
          ". Security and compliance were part of the job — encryption, vulnerability management, and audit-ready systems.",
      },
    ],
    [
      { text: "I'm now focused on " },
      { text: "Solutions / Forward Deployed Engineering", strong: true },
      {
        text:
          ": taking a real business workflow, scoping it with the people who run it, and building the system end to end. My current build is an HCP speaker-event compliance and spend tracker for pharma. I hold the ",
      },
      { text: "AWS Cloud Practitioner", strong: true },
      { text: " cert and am working toward AWS Solutions Architect – Associate." },
    ],
    [
      { text: "I graduated from the " },
      { text: "University of Maryland", strong: true },
      { text: " with a B.S. in Computer Science in 2023." },
    ],
  ],
  cards: [
    { label: "Current role", value: "Software Engineer II @ JPMorgan Chase" },
    { label: "Previously", value: "Software Engineer @ Fiserv (2021 — 2026)" },
    { label: "Education", value: "B.S. CS — Univ. of Maryland '23" },
    { label: "Certification", value: "AWS Cloud Practitioner" },
    { label: "In progress", value: "AWS Solutions Architect – Associate (exam Feb 2027)" },
  ],
};

export const skills = [
  // Only skills Nikhil would defend in an interview (trimmed Dec 2026)
  { title: "Languages", tags: ["Java", "Python", "TypeScript / JavaScript", "SQL"] },
  { title: "Frontend", tags: ["React", "Angular", "Redux", "Material-UI"] },
  { title: "Backend", tags: ["Spring Boot", "Flask", "SQLAlchemy", "Kafka", "REST APIs"] },
  { title: "Cloud & DevOps", tags: ["AWS", "OpenShift", "Docker", "Jenkins", "Spinnaker", "CI/CD"] },
  { title: "Databases", tags: ["Oracle SQL", "MySQL", "SQL Server"] },
  { title: "Practices", tags: ["RBAC", "Production support", "Splunk alerting", "Fortify / Sonatype", "Agile / Scrum"] },
];

export type ExperienceItem = {
  company: string;
  dates: string;
  badge: { label: string; kind: "ft" | "int" };
  role: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "JPMorgan Chase",
    dates: "March 2026 — Present",
    badge: { label: "Full-time", kind: "ft" },
    role: "Software Engineer II",
    points: [
      "Delivered an end-to-end REST API integration across two customer-support applications, coordinating with the separate teams that owned each application and the embedded module, with error handling and retry support.",
      "Built role-based access for the customer-verification step that 50+ call specialists complete before reaching account data, restricting PCI information to verified callers.",
      "Partnered with a product manager and the call specialists who use the application to gather requirements and iterate; demoed the verification screen to business stakeholders across each user scenario.",
      "Brought Card and Retail portfolio data into the support experience through account APIs: account-type detection, identifiers, status indicators, and portfolio-specific account lists.",
      "Deployed API services through Jenkins and Spinnaker pipelines and added component tests across React UI and Java API services.",
      "Take monthly 12–13 hour production-support shifts monitoring Control-M batch jobs and troubleshooting live issues on Unix servers; defined Splunk alerts for customer-information workflows.",
    ],
  },
  {
    company: "Fiserv",
    dates: "June 2022 — March 2026 (part-time through May 2023)",
    badge: { label: "Full-time", kind: "ft" },
    role: "Software Engineer",
    points: [
      "Worked with the Network Management team to replace a script-based process with a React GUI for uploading, processing, and visualizing VisaNet BIN reports run twice a month, improving data consistency and regulatory compliance.",
      "Helped build a centralized Event Monitoring Tool (React, Flask) with 5–10 regular users to track issues across EFT platforms and support faster resolution.",
      "Built and maintained production applications on both Java/Spring Boot and Python/Flask, choosing the framework to fit each application.",
      "Managed Kafka topics for real-time fintech data flows and supported integrations across services.",
      "Managed CI/CD for 20 Java and Python applications: standardized OpenShift templates, improved Jenkins pipelines, and supported release management through Jira.",
      "Remediated application security findings with Fortify and Sonatype, and worked with Oracle stored procedures and DDL/DML operations to optimize storage and retrieval.",
    ],
  },
  {
    company: "Fiserv",
    dates: "June 2021 — Aug 2021",
    badge: { label: "Internship", kind: "int" },
    role: "Software Engineer Intern",
    points: [
      "Helped develop an internal audit GUI using React and Spring Boot microservices for transaction tracking.",
      "Participated in Agile team meetings and contributed to development cycles.",
      "Installed and troubleshot test environments.",
      "Explored Spring Cache to improve database query efficiency.",
    ],
  },
  {
    company: "Centsai",
    dates: "Oct 2020 — Jan 2021",
    badge: { label: "Internship", kind: "int" },
    role: "Market Research Intern",
    points: [
      "Collected and structured U.S. and Mexico market data by building scrapers against the Yelp Fusion API.",
      "Uploaded and managed client data in Salesforce using CSV imports with duplicate checks.",
    ],
  },
];

export type Project = {
  name: string;
  status?: "In progress" | "Active" | "Complete";
  description: string;
  tags: string[];
  repo: string;
};

// Order = display order. Lead with a finished project, not an in-progress one.
export const projects: Project[] = [
  {
    name: "ecfp-outlook-addin",
    description:
      "Email Carbon Footprint (eCFP) Outlook add-in POC: per-email footprint on read, live estimate while composing, and cumulative tracking with thresholds and badges — all client-side.",
    tags: ["TypeScript", "React", "Office.js", "Microsoft Graph"],
    repo: "https://github.com/nik112001/ecfp-outlook-addin",
  },
  {
    name: "Face-Auth-App",
    description:
      "Passwordless facial-recognition login: React front end, Flask API, OpenCV face detection, and JWT-issued sessions.",
    tags: ["React", "Flask", "OpenCV", "JWT"],
    repo: "https://github.com/nik112001/Face-Auth-App",
  },
  {
    name: "hcp-event-tracker",
    status: "In progress",
    description:
      "Loop 1: a pharma HCP speaker-event workflow — speaker contracting, cost capture, and Sunshine Act / Open Payments spend reporting, scoped to one event with synthetic data. Session 1 done: data model, seeded demo event, and FastAPI + SQLAlchemy backend.",
    tags: ["Workflow app", "Compliance", "FastAPI", "Discovery-led"],
    repo: "https://github.com/nik112001/hcp-event-tracker",
  },
  {
    name: "equity-research-platform",
    status: "In progress",
    description:
      "End-to-end equity research platform on Databricks: Delta Live Tables medallion pipelines over market data, filings, and news, with Power BI reporting and Mosaic AI agents for natural-language research.",
    tags: ["Databricks", "Delta Live Tables", "Power BI", "Python"],
    repo: "https://github.com/nik112001/equity-research-platform",
  },
  {
    name: "NodalExchangeProject",
    description:
      "Two Spring Boot services (Java and Kotlin) exchanging messages over RabbitMQ, containerized with Docker Compose.",
    tags: ["Spring Boot", "Kotlin", "RabbitMQ", "Docker"],
    repo: "https://github.com/nik112001/NodalExchangeProject",
  },
];

export const contact = {
  intro:
    "Open to Solutions Engineer and Forward Deployed Engineer roles in New York. If you have a customer problem worth building for, I'd love to hear about it.",
  links: [
    { type: "Email", val: "nikhilkotta20@gmail.com", href: "mailto:nikhilkotta20@gmail.com", icon: "✉" },
    { type: "LinkedIn", val: "nikhil-kotta", href: "https://www.linkedin.com/in/nikhil-kotta-85872019b", icon: "in" },
    { type: "GitHub", val: "nik112001", href: "https://github.com/nik112001", icon: "⌥" },
  ],
};

export const nav = [
  { num: "00", label: "Home", href: "#hero" },
  { num: "01", label: "About", href: "#about" },
  { num: "02", label: "Experience", href: "#experience" },
  { num: "03", label: "Projects", href: "#projects" },
  { num: "04", label: "Skills", href: "#skills" },
  { num: "05", label: "Contact", href: "#contact" },
];
