const ProjectsData = {
  title: "My Projects",
  subtitle: "Some things I've built",
  filters: ["All", "Web Application", "Frontend", "UI Design"],
  projects: [
    {
      id: 1,
      title: "Notes App",
      description:
        "A modern personal notes-app featuring responsive layouts and reusable components.",
      image: "/images/project-1.png",
      category: "Web Application",
      technologies: ["React","Node.js", "Bootstrap", "JavaScript"],
      demoUrl: "https://aziz-notes.vercel.app",
    },
    {
      id: 2,
      title: "Market Management System",
      description:
        "A web interface for organizing markets, shops, tenants, and payments.",
      image: "/images/project-2.png",
      category: "Web Application",
      technologies: ["React", "Bootstrap", "API"],
      demoUrl: "",
    },
    {
      id: 3,
      title: "Dashboard UI",
      description:
        "A responsive dashboard concept with statistics and data cards.",
      image: "/images/project-3.png",
      category: "UI Design",
      technologies: ["React", "Bootstrap", "CSS"],
      githubUrl: "",
      demoUrl: "",
    },
  ],
};

export default ProjectsData;