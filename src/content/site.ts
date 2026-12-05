/**
 * EVERYTHING you see on the site lives in this file.
 * To update the portfolio: edit the text below, save, and push to GitHub.
 * Vercel redeploys automatically.
 *
 * Optional fields can simply be deleted or left out (for example a project
 * with no `links` just won't show link buttons).
 */

export const site = {
  name: "Durgesh Kale",
  title: "Durgesh Kale | Backend, ML and AI Engineer",
  description:
    "Backend, ML and AI engineer from Nagpur, India. Builds backend systems, computer vision pipelines and LLM applications with Python.",
  // Set this once you own a domain, e.g. "https://durgeshkale.dev"
  url: "",

  tagline: "Backend and AI engineer, building with Python.",
  intro:
    "Computer Science student interested in backend engineering and applied AI, with hands-on experience building and deploying real-world projects.",

  email: "kaledurgesh62@gmail.com",
  github: "https://github.com/Durgeshkale",
  linkedin: "https://www.linkedin.com/in/durgesh-kale2009",
  leetcode: "https://leetcode.com/u/Durgesh_k20/",
  resume: "/Durgesh_Kale_Resume.pdf", // file lives in /public

  // The little Python console in the hero. Add or remove rows freely.
  repl: [
    { cmd: "me.roles", out: "['Backend', 'ML', 'AI', 'Python']" },
    { cmd: "me.location", out: "'Nagpur, India'" },
    { cmd: "me.open_to", out: "'internships, full-time, remote'" },
  ],

  contact: {
    heading: "Let’s build something together.",
    text: "Open to backend, ML and AI engineering internships and full-time roles across India or remote.",
  },
};

export type Project = {
  name: string;
  description: string;
  highlight?: string;
  status?: string;
  stack: string[];
  lang: { name: string; color: string };
  links?: { code?: string; demo?: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Aerial Surveillance System",
    description:
      "Object detection for drone imagery with a threat-assessment dashboard. Led a team of four.",
    highlight: "68.21% mAP@50 on VisDrone2019-DET",
    stack: ["YOLOv8", "PyTorch", "OpenCV", "Flask", "Docker"],
    lang: { name: "Python", color: "#3572A5" },
    links: {
      code: "https://github.com/Durgeshkale/aerial-surveillance-yolov8",
      // demo: "https://huggingface.co/spaces/...",
    },
    featured: true,
  },
  {
    name: "TwinMind",
    description:
      "An LLM assistant that lets recruiters explore my skills and check job fit by chatting.",
    highlight: "Streaming chat with guardrails against unsupported claims",
    stack: ["FastAPI", "React", "Pydantic", "Groq API"],
    lang: { name: "Python", color: "#3572A5" },
    // links: { code: "https://github.com/Durgeshkale/...", demo: "..." },
    featured: true,
  },
  {
    name: "AgentVault",
    description:
      "Persistent, auditable memory and permission layer for AI agents.",
    highlight: "Append-only event log with permission checks before every action",
    status: "In development",
    stack: ["FastAPI", "PostgreSQL", "MCP", "Event sourcing"],
    lang: { name: "Python", color: "#3572A5" },
    // links: { code: "https://github.com/Durgeshkale/..." },
    featured: true,
  },
  {
    name: "SecureHer",
    description:
      "Women’s safety web app with shake-triggered SOS, emergency contacts and a fake caller.",
    stack: ["Next.js", "Tailwind CSS", "IndexedDB", "Google Maps API"],
    lang: { name: "Next.js", color: "#e6edf3" },
  },
  {
    name: "Surajya",
    description:
      "Blockchain platform that records municipal grievances immutably. Built with a teammate.",
    highlight: "4th of 150+ teams at Hack-ON 2026",
    stack: ["Solidity", "React", "Web3.js"],
    lang: { name: "Solidity", color: "#AA6746" },
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"] },
  {
    label: "Backend",
    items: ["FastAPI", "Flask", "REST APIs", "Pydantic", "PostgreSQL", "SQLite", "Node.js", "MCP"],
  },
  {
    label: "AI and ML",
    items: ["PyTorch", "YOLOv8", "OpenCV", "scikit-learn", "NumPy", "Pandas", "LLM APIs", "Prompt engineering"],
  },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  { label: "Tools", items: ["Git", "GitHub", "Docker", "Linux", "Hugging Face Spaces"] },
  {
    label: "Core CS",
    items: ["Data structures", "Algorithms", "OOP", "Operating systems", "Networks", "DBMS", "System design"],
  },
];

export const experience = [
  {
    role: "Marketing Associate",
    org: "Google Developer Groups on Campus, GCOEN",
    period: "Aug 2024 – Jun 2025",
    text: "Led a 7-member marketing team and co-organised Hack-ON, a hackathon with 150+ teams.",
  },
  {
    role: "Social Media Head",
    org: "Adhyaaya Technical Fest, GCOEN",
    period: "2025",
    text: "Ran social media strategy and campaigns with the organising committee.",
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Government College of Engineering, Nagpur",
    period: "2023 – 2027",
    score: "CGPA 7.71 / 10 (up to 6th semester)",
  },
  {
    degree: "HSC (Class 12), MSBSHSE",
    school: "Yashoda Higher Secondary School and College, Nagpur",
    period: "2023",
    score: "77.83%",
  },
  {
    degree: "SSC (Class 10), MSBSHSE",
    school: "Tapovan School, Nagpur",
    period: "2021",
    score: "89.40%",
  },
];

export const hackathons = [
  { event: "Hack-ON, GDGC GCOEN (Feb 2026)", result: "4th of 150+ teams" },
  { event: "Smart India Hackathon 2025", result: "Top 5, inter-college round" },
  { event: "NASA Space Apps Hackathon, RCOEM", result: "Finalist" },
  { event: "Central India Hackathon, Fireblaze", result: "Finalist" },
  { event: "Engineering India Hackathon 2024", result: "Top 10" },
];

export const leetcode = { text: "170+ problems solved, mainly in C++" };
