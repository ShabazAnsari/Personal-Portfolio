import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
} from "lucide-react";

export const profile = {
  name: "Md Shabaz Ansari",
  title: "Software Engineer",
  location: "India",
  email: "mdshabazansari835@gmail.com",
  phone: "+91 6296150726",
  summary:
    "Motivated and detail-oriented B.Tech graduate in Electronics and Communication Engineering with a strong foundation in software development, data structures and algorithms, and full-stack web development. Proficient in C++, JavaScript, React.js, Node.js, Express.js, and MongoDB, with hands-on experience building real-world web applications and AI-based projects. Passionate about solving complex problems, learning new technologies, and developing innovative solutions.",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "MERN Stack Enthusiast",
    "Problem Solver",
  ],
  resumeUrl: "/MdShabazAnsari_Resume.pdf",
  socials: {
    github: "https://github.com/ShabazAnsari",
    linkedin: "https://in.linkedin.com/in/shabaz-ansari-94603a208",
    leetcode: "https://leetcode.com/u/SHABAZANSARI",
    email: "mailto:mdshabazansari835@gmail.com",
  },
};

export const skillGroups = [
  { icon: Code2, title: "Languages", items: [
    { name: "C++", level: 85 },
    { name: "JavaScript", level: 85 },
    { name: "C", level: 75 },
  ]},
  { icon: Layout, title: "Frontend", items: [
    { name: "React.js", level: 85 },
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
  ]},
  { icon: Server, title: "Backend", items: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 80 },
  ]},
  { icon: Database, title: "Database", items: [
    { name: "MongoDB", level: 80 },
  ]},
  { icon: Wrench, title: "Tools", items: [
    { name: "Git", level: 85 },
    { name: "GitHub", level: 90 },
    { name: "Linux", level: 70 },
  ]},
  { icon: BrainCircuit, title: "Core Concepts", items: [
    { name: "DSA", level: 80 },
    { name: "OOPs", level: 85 },
    { name: "REST APIs", level: 85 },
    { name: "JWT", level: 80 },
    { name: "OS & Networks", level: 70 },
  ]},
];

export const projects = [
  {
    title: "Todo App (Full-Stack)",
    description:
      "Full-stack Todo app with JWT auth, bcrypt password hashing, and RESTful APIs for tasks. Backed by MongoDB Atlas for cloud persistence.",
    tech: ["Node.js", "Express", "MongoDB", "JavaScript", "JWT"],
    github: "https://github.com/ShabazAnsari",
    demo: "",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Mobile-responsive portfolio showcasing skills, projects and achievements with animations, hover effects and a direct contact section.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ShabazAnsari",
    demo: "",
  },
  {
    title: "Autonomous Fire Fighting Robot",
    description:
      "Autonomous fire detection and suppression system with obstacle avoidance and Wi-Fi monitoring. Sensor interfacing, motor control and real-time alerts.",
    tech: ["Arduino UNO", "ESP8266", "Embedded C/C++", "IoT", "HC-SR04", "LM35", "L298N"],
    github: "",
    demo: "",
  },
];

export const achievements = [
  { value: 30, suffix: "%", label: "Website engagement lift" },
  { value: 25, suffix: "%", label: "App downloads increase" },
  { value: 2, suffix: " wks", label: "Ahead of schedule" },
  { value: 90, suffix: "%", label: "Code coverage" },
];

export const education = [
  {
    degree: "Bachelor of Technology — ECE",
    school: "Techno International New Town",
    year: "2026",
    score: "CGPA 7.08 / 10",
  },
  {
    degree: "Senior School (Class XII)",
    school: "Green Point Academy",
    year: "2022",
    score: "68%",
  },
  {
    degree: "Secondary School (Class X)",
    school: "Green Point Academy",
    year: "2020",
    score: "81.5%",
  },
];

export const certifications = [
  {
    name: "Accenture Developer & Technology Job Simulation",
    year: "2024",
    issuer: "Accenture",
  },
  {
    name: "TATA Data Visualization: Empowering Business with Effective Insights",
    year: "2025",
    issuer: "TATA",
  },
];

export const codingProfiles = [
  { name: "GitHub", handle: "ShabazAnsari", url: "https://github.com/ShabazAnsari" },
  { name: "LinkedIn", handle: "shabaz-ansari", url: "https://in.linkedin.com/in/shabaz-ansari-94603a208" },
  { name: "LeetCode", handle: "SHABAZANSARI", url: "https://leetcode.com/u/SHABAZANSARI" },
];
