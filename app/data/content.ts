// ─────────────────────────────────────────────────────────────
// Single source of truth for all site content.
// To update the site, edit this file only — every section renders from it.
// See docs/UPDATING.md for the update checklist.
// ─────────────────────────────────────────────────────────────

export const lastUpdated = "December 2026";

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
  pre: "// software_engineer.exe —",
  preHighlight: "currently running at JPMorgan Chase",
  // Paragraph segments; `strong: true` renders bold
  sub: [
    { text: "Software Engineer II at " },
    { text: "JPMorgan Chase", strong: true },
    { text: ", after five years at " },
    { text: "Fiserv", strong: true },
    {
      text:
        " shipping real-time fintech systems that other teams depend on. I like the part of engineering that sits next to the user — understanding the workflow, scoping the problem, and delivering something that holds up in production. ",
    },
    { text: "AWS certified", strong: true },
    { text: ", " },
    { text: "UMD CS grad", strong: true },
    { text: ", targeting Solutions / Forward Deployed Engineering roles in NYC." },
  ],
  chips: ["Python", "React.js", "Java", "Kafka", "AWS", "OpenShift", "Flask", "Oracle SQL", "Docker", "Spring Boot"],
};

export const about = {
  paragraphs: [
    [
      { text: "Software engineer at " },
      { text: "JPMorgan Chase", strong: true },
      {
        text:
          ", and before that five years at Fiserv (intern to full-time engineer), one of the world's largest fintech companies. I've worked across the full stack — frontend dashboards, backend APIs, cloud deployments, and everything in between.",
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
  { title: "Languages", tags: ["Python", "JavaScript", "Java", "C / C++", "Ruby", "Swift", "R", "MATLAB"] },
  { title: "Frontend", tags: ["React.js", "Redux", "Material-UI", "Axios", "HTML5", "CSS3"] },
  { title: "Backend", tags: ["Flask", "Spring Boot", "SQLAlchemy", "Celery", "Kafka", "REST APIs"] },
  { title: "Cloud & DevOps", tags: ["AWS", "Azure", "OpenShift", "Docker", "Jenkins", "CI/CD", "Fortify"] },
  { title: "Databases", tags: ["Oracle SQL", "MySQL", "SQL Server"] },
  { title: "Concepts", tags: ["Microservices", "OOP", "Data Encryption", "Agile / Scrum", "JIRA"] },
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
    // TODO(Nikhil): paste the JPMorgan bullets from resume-current.md here.
    // Left empty on purpose so nothing unverified appears on the live site.
    points: [],
  },
  {
    company: "Fiserv",
    dates: "June 2023 — 2026",
    badge: { label: "Full-time", kind: "ft" },
    role: "Software Engineer",
    points: [
      "Managed CI/CD pipelines for 20 production applications and led vulnerability management with Fortify and Sonatype, ensuring security compliance across fintech platforms.",
      "Built the Event Monitoring Tool (EMT) using React.js and Flask — a centralized dashboard that gives engineers real-time visibility into EFT platform issues, cutting resolution times and reducing client impact.",
      "Developed the NOR CWSI GUI for the Network Management team to upload and process VisaNet BIN reports, tightening data consistency and keeping the business compliant.",
      "Managed Kafka topics handling real-time financial data streams across EFT platforms — making sure the right data gets to the right place, fast.",
      "Designed standardized Red Hat OpenShift deployment templates and improved Jenkins pipelines, making release management smoother for the whole team.",
      "Worked directly with Oracle databases — writing and optimizing stored procedures and data retrieval queries for high-volume fintech workloads.",
    ],
  },
  {
    company: "Fiserv",
    dates: "June 2021 — May 2023",
    badge: { label: "Internship", kind: "int" },
    role: "Software Engineer Intern",
    points: [
      "Contributed to an internal Audit GUI built on React.js and Spring Boot microservices — giving finance teams a clear view of transaction history and audit trails.",
      "Embedded in Agile development cycles (CPT, SCRUM, DT) from day one — attending standups, sprint planning, and retrospectives alongside the full engineering team.",
      "Set up and troubleshot test environments across PEN, SONA, and QA, keeping the team unblocked during development and release cycles.",
      "Delivered measurable backend performance improvements using Spring Cache, reducing redundant database calls on frequently-accessed endpoints.",
    ],
  },
  {
    company: "Centsai",
    dates: "Oct 2020 — Jan 2021",
    badge: { label: "Internship", kind: "int" },
    role: "Market Research Intern",
    points: [
      "Collected and structured U.S. and Mexico market data by building scrapers against the Yelp Fusion API.",
      "Automated Salesforce data uploads using CSV pipelines, saving the team hours of manual data entry per week.",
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

// Order = display order. Put the strongest SE/FDE story first.
export const projects: Project[] = [
  {
    name: "hcp-event-tracker",
    status: "In progress",
    description:
      "Loop 1: a pharma HCP speaker-event workflow — speaker contracting, cost capture, and Sunshine Act / Open Payments spend reporting, scoped to one event with synthetic data.",
    tags: ["Workflow app", "Compliance", "Discovery-led"],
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
    { type: "Phone", val: "609-598-1676", href: "tel:6095981676", icon: "✆" },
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
