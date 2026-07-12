export const profile = {
  name: "Kaushik Das",
  role: "Full Stack Software Engineer",
  location: "Tripura, India",
  phone: "+91 8974393565",
  email: "kaushikd696@gmail.com",
  linkedin: "https://www.linkedin.com/in/kaushik-das",
  github: "https://github.com/kaushikdas",
  summary:
    "Full Stack Software Engineer with 4+ years of experience building and scaling production web applications across React, Node.js, and NestJS. Skilled at owning features end-to-end — from API design to responsive UI — with a track record of improving performance, reliability, and team velocity.",
};

export const stats = [
  { value: 4, suffix: "+", label: "Years of experience" },
  { value: 60, suffix: "%", label: "API response time reduced" },
  { value: 1000, suffix: "+", label: "Monthly transactions handled" },
  { value: 99.2, suffix: "%", label: "Payment success rate", decimals: 1 },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Hipster Inc.",
    role: "Senior Software Engineer",
    period: "Nov 2025 — Present",
    location: "Remote",
    bullets: [
      "Built a real-time spa booking and scheduling system handling 1,000+ appointments per month — dynamic slot management cut double-booking errors by 95% and booking completion time from 90s to 35s.",
      "Designed and shipped a membership management module supporting 2,500+ active subscriptions with secure payment workflows at a 99.2% transaction success rate.",
      "Re-architected core backend services in Node.js, reducing average API response time by 60% (~900ms → ~360ms) and cutting production error rates by 40% via optimized queries and caching.",
    ],
    tech: ["Node.js", "React", "TypeScript", "MongoDB", "Redis / Caching"],
  },
  {
    company: "Publiq Studio",
    role: "Full Stack Developer",
    period: "Aug 2023 — Nov 2025",
    location: "Remote",
    bullets: [
      "Led frontend development from the ground up with React, TypeScript, Tailwind CSS, and Redux Toolkit — shipped 20+ production features and improved page load performance by 35%.",
      "Architected a microfrontend platform using Module Federation, integrating 5 independently deployable sub-applications and cutting per-team deployment time from 2 days to under 4 hours.",
      "Mentored an incoming intern over 6 months, structuring onboarding and code review practices that brought them to independent feature delivery within 8 weeks.",
      "Built a Node.js Service Provider API panel processing 10,000+ records daily for the internal operations team.",
    ],
    tech: ["React", "TypeScript", "Module Federation", "Redux Toolkit", "Node.js", "Tailwind CSS"],
  },
  {
    company: "Spenza",
    role: "Full Stack Developer",
    period: "Aug 2022 — Apr 2023",
    location: "Remote",
    bullets: [
      "Designed integration workflows for 8+ third-party vendor products, building a monitoring system that improved vendor uptime visibility and reduced unresolved incidents by 30%.",
      "Built modular REST APIs and backend services with NestJS, Node.js, and TypeScript — 15+ endpoints across core business logic layers.",
      "Implemented Jest-based unit and integration testing, reaching 80%+ coverage on critical services and reducing post-release bugs by 25%.",
    ],
    tech: ["NestJS", "Node.js", "TypeScript", "Jest", "REST APIs"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  metric: { value: string; label: string };
  tech: string[];
  size: "large" | "small";
};

export const projects: Project[] = [
  {
    title: "Real-time Booking Engine",
    category: "Scheduling System — Hipster Inc.",
    description:
      "Spa booking and scheduling platform with dynamic slot management. Double-booking errors down 95%, booking completion time cut from 90s to 35s.",
    metric: { value: "1,000+", label: "appointments / month" },
    tech: ["Node.js", "React", "MongoDB", "Redis"],
    size: "large",
  },
  {
    title: "Microfrontend Platform",
    category: "Frontend Architecture — Publiq Studio",
    description:
      "Module Federation architecture integrating 5 independently deployable sub-applications. Per-team deployment time dropped from 2 days to under 4 hours.",
    metric: { value: "5", label: "independent sub-apps" },
    tech: ["Module Federation", "React", "TypeScript"],
    size: "large",
  },
  {
    title: "Membership & Payments",
    category: "Fintech Module — Hipster Inc.",
    description:
      "Secure payment workflows behind a membership management module supporting thousands of active subscriptions.",
    metric: { value: "99.2%", label: "transaction success" },
    tech: ["Node.js", "Payment APIs", "MongoDB"],
    size: "small",
  },
  {
    title: "SP Operations Panel",
    category: "Internal Tooling — Publiq Studio",
    description:
      "Node.js service-provider API panel streamlining daily backend operations for the internal ops team.",
    metric: { value: "10K+", label: "records / day" },
    tech: ["Node.js", "Express", "REST"],
    size: "small",
  },
  {
    title: "Vendor Integration Hub",
    category: "Monitoring System — Spenza",
    description:
      "Integration workflows for 8+ third-party vendors with uptime monitoring that cut unresolved incidents by 30%.",
    metric: { value: "8+", label: "vendor integrations" },
    tech: ["NestJS", "TypeScript", "Jest"],
    size: "small",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Java", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "Module Federation",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "REST API Design", "MongoDB"],
  },
  {
    title: "DevOps & Tools",
    items: ["Docker", "AWS", "Git / GitHub", "Vercel", "Jest", "Render", "Heroku"],
  },
  {
    title: "Practices",
    items: ["Agile Development", "Code Review", "Technical Mentorship", "Project Management"],
  },
];

export const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "MongoDB",
  "Tailwind CSS",
  "Module Federation",
  "Docker",
  "AWS",
  "Redux Toolkit",
  "Jest",
  "Express.js",
  "Zustand",
];

export const education = {
  school: "Chitkara University (CIET)",
  degree: "B.E. in Computer Science and Engineering",
  period: "Aug 2019 — Jul 2023",
  location: "Punjab, India",
  gpa: "9.68 / 10.0 CGPA",
};

export const certifications = [
  {
    title: "Practical First Steps with CockroachDB",
    org: "CockroachDB University",
    year: "Jun 2021",
  },
  {
    title: "Programming Foundations with Frontend",
    org: "Coursera",
    year: "",
  },
];
