/** All the text on the site lives here. An empty link ("") hides its button. */
export const person = {
  name: "Muhammad Umer",
  role: "Junior MERN stack developer",
  city: "Karachi",
  email: "umermemon543211@gmail.com",
  phone: "+92 312 2126089",
  whatsapp: "923122126089",
};

/** TODO: these open each site's home page. Replace them with your profile links. */
export const socials = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
].filter((s) => s.href);

/** The big banner headline, one entry per line. Keep both lines short. */
export const tagline = ["From idea", "to live"];

export const intro =
  "I build full-stack web apps with MongoDB, Express, React and Node.js.";

/** The scroll story. Each chapter matches one shape of the particle cloud. */
export const chapters = [
  {
    title: "It starts as code",
    text: "JavaScript on both sides: React in the browser, Node.js on the server.",
  },
  {
    title: "Code becomes a screen",
    text: "React components and Tailwind CSS, laid out for a phone as well as a laptop.",
  },
  {
    title: "The data gets a home",
    text: "MongoDB stores it. Express and JWT logins decide who can see it.",
  },
  {
    title: "Then it goes live",
    text: "My chat app is deployed on Render, with its data on MongoDB Atlas.",
  },
];

export type Preview = "notes" | "chat" | "recipes" | "vault" | "todo";

export type Project = {
  name: string;
  text: string;
  tools: string[];
  preview: Preview;
  live: string;
  code: string;
};

export const projects: Project[] = [
  {
    name: "AI Notes Builder",
    text: "Students type a topic and get exam notes, diagrams and revision content written by AI. It runs on credits, with Stripe payments and secure logins.",
    tools: ["MongoDB", "Express", "React", "Node.js", "Stripe", "JWT"],
    preview: "notes",
    live: "",
    code: "",
  },
  {
    name: "Real-time chat",
    text: "One-to-one messaging in the style of WhatsApp, with live typing, online status and image uploads.",
    tools: ["Socket.io", "React", "Redux Toolkit", "Node.js", "MongoDB", "Cloudinary"],
    preview: "chat",
    live: "",
    code: "",
  },
  {
    name: "Food recipes",
    text: "Sign up, save your own recipes with photos, filter them by tag and mark the favourites.",
    tools: ["React", "Tailwind CSS", "Express", "MongoDB", "Multer", "bcrypt"],
    preview: "recipes",
    live: "",
    code: "",
  },
  {
    name: "Password manager",
    text: "One place for saved logins, with a copy button on every row and a layout that works on any screen.",
    tools: ["React", "Tailwind CSS", "Express", "MongoDB"],
    preview: "vault",
    live: "",
    code: "",
  },
  {
    name: "To-do app",
    text: "Add a task, tick it off, delete it. A small React project about managing state well.",
    tools: ["React", "Tailwind CSS"],
    preview: "todo",
    live: "",
    code: "",
  },
];

export const about =
  "I'm a computer science student who learns by building, and a full stack developer intern at IISOL. I like clean, responsive apps, efficient code and working in a team.";

/** Shown under the About statement, in this order. */
export const timeline = [
  {
    label: "Experience",
    title: "Full Stack Developer, paid internship",
    detail: "IISOL, 2026 to present",
  },
  {
    label: "Education",
    title: "Bachelor of Science in Computer Science",
    detail: "Mohammad Ali Jinnah University (MAJU), 2024 to 2028",
  },
  {
    label: "Certification",
    title: "Linux Essentials",
    detail: "Cisco Networking Academy, December 2026",
  },
];

export const skills = [
  ["HTML", "CSS", "JavaScript", "React", "Express.js", "MongoDB", "Node.js"],
  ["Version control (Git)", "Claude Code", "Tailwind CSS", "Redux Toolkit", "Socket.io", "JWT", "Stripe"],
];
