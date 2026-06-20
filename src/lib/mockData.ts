export type Skill = { name: string; level: number; certificate?: string };
export type Project = {
  id: string;
  title: string;
  type: "Major" | "Minor";
  description: string;
  tech: string[];
  link?: string;
};
export type Education = {
  degree: string;
  institution: string;
  year: string;
  score: string;
};
export type Student = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  jobRole: string;
  linkedin: string;
  github: string;
  portfolio?: string;
  status: "Fresher" | "Experienced";
  company?: string;
  role?: string;
  skills: Skill[];
  projects: Project[];
  education: Education[];
  achievements: string[];
  strengths: string[];
  profileStrength: number;
};

export type WorkMode = "Remote" | "Hybrid" | "Offline";
export type Job = {
  id: string;
  role: string;
  company: string;
  location: string;
  workMode: WorkMode;
  salaryMin: number;
  salaryMax: number;
  description: string;
  requiredSkills: { name: string; min: number }[];
  education: string;
  minStrength: number;
  portfolioRequired: boolean;
  applicants: number;
  postedAt: string;
};

export const mockStudents: Student[] = [
  {
    id: "s1",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    phone: "+91 90000 12345",
    address: "Bengaluru, KA",
    jobRole: "Frontend Engineer",
    linkedin: "https://linkedin.com/in/aarav",
    github: "https://github.com/aarav",
    portfolio: "https://aarav.dev",
    status: "Fresher",
    skills: [
      { name: "React", level: 82 },
      { name: "TypeScript", level: 74 },
      { name: "Tailwind", level: 88 },
      { name: "Node.js", level: 61 },
    ],
    projects: [
      { id: "p1", title: "StudyHub", type: "Major", description: "Collaborative notes platform.", tech: ["React", "Supabase"], link: "#" },
      { id: "p2", title: "Pomodoro Lite", type: "Minor", description: "Focus timer PWA.", tech: ["Vite", "TS"] },
    ],
    education: [
      { degree: "B.Tech CSE", institution: "VIT Vellore", year: "2022–2026", score: "8.9 CGPA" },
    ],
    achievements: ["Smart India Hackathon Finalist", "GSoC contributor"],
    strengths: ["UI Design", "Problem solving", "Quick learner"],
    profileStrength: 78,
  },
  {
    id: "s2",
    name: "Diya Kapoor",
    email: "diya@example.com",
    phone: "+91 98888 22221",
    address: "Pune, MH",
    jobRole: "Data Analyst",
    linkedin: "https://linkedin.com/in/diya",
    github: "https://github.com/diya",
    status: "Experienced",
    company: "Brightline Analytics",
    role: "Jr. Data Analyst",
    skills: [
      { name: "Python", level: 86 },
      { name: "SQL", level: 90 },
      { name: "PowerBI", level: 72 },
    ],
    projects: [
      { id: "p3", title: "Retail Churn Model", type: "Major", description: "Predictive churn with XGBoost.", tech: ["Python", "XGBoost"] },
    ],
    education: [{ degree: "B.Sc Statistics", institution: "Fergusson College", year: "2020–2023", score: "82%" }],
    achievements: ["Kaggle Expert"],
    strengths: ["Analytical", "Storytelling"],
    profileStrength: 84,
  },
];

export const mockJobs: Job[] = [
  {
    id: "j1",
    role: "Frontend Engineer Intern",
    company: "Lumen Labs",
    location: "Bengaluru, India",
    workMode: "Hybrid",
    salaryMin: 6,
    salaryMax: 9,
    description: "Build delightful product surfaces in React + TypeScript with our design team.",
    requiredSkills: [
      { name: "React", min: 70 },
      { name: "TypeScript", min: 60 },
      { name: "Tailwind", min: 65 },
    ],
    education: "B.Tech / B.E. in CS or related",
    minStrength: 70,
    portfolioRequired: true,
    applicants: 42,
    postedAt: "2d ago",
  },
  {
    id: "j2",
    role: "Data Analyst",
    company: "Brightline",
    location: "Remote",
    workMode: "Remote",
    salaryMin: 8,
    salaryMax: 12,
    description: "Own dashboards, modelling and stakeholder reporting end-to-end.",
    requiredSkills: [
      { name: "SQL", min: 80 },
      { name: "Python", min: 70 },
    ],
    education: "Any graduate with analytics background",
    minStrength: 75,
    portfolioRequired: false,
    applicants: 18,
    postedAt: "5d ago",
  },
  {
    id: "j3",
    role: "Backend Engineer",
    company: "Northwind",
    location: "Hyderabad, India",
    workMode: "Offline",
    salaryMin: 10,
    salaryMax: 16,
    description: "Design scalable APIs and data pipelines for fintech workloads.",
    requiredSkills: [
      { name: "Node.js", min: 75 },
      { name: "Postgres", min: 70 },
    ],
    education: "B.Tech CS",
    minStrength: 72,
    portfolioRequired: false,
    applicants: 27,
    postedAt: "1w ago",
  },
];
