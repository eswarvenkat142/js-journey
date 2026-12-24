// Navigation links
export const links = [
  { id: 1, label: "Home", href: "#home" },
  { id: 2, label: "Skills", href: "#skills" },
  { id: 3, label: "Projects", href: "#projects" },
  { id: 4, label: "Contact", href: "#contact" }
];

// Skills
export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Git",
  "REST APIs"
];

// Project details
export const projects = [
  {
    id: 1,
    title: "To-Do App",
    description: "Manage daily tasks with localStorage.",
    link: "/projects/todo/index.html",
    tags: ["JavaScript", "DOM", "localStorage"],
    featured: true
  },
  {
    id: 2,
    title: "Student Report",
    description: "Calculate student marks and results.",
    link: "/projects/student-report/index.html",
    tags: ["JavaScript", "DOM"],
    featured: false
  },
  {
    id: 3,
    title: "Users Loader",
    description: "Fetch and display users from an API.",
    link: "/projects/users-loader/index.html",
    tags: ["Fetch", "Async/Await"],
    featured: false
  }
];