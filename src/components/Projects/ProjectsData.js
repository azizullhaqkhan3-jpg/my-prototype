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
      title: "Parlor Shop",
      description:
        "Explore our beautiful collection of makeup, perfumes, skincare, jewelry, handbags and hair care products.",
      image: "/images/project-2.png",
      category: "Frontend",
      technologies: ["React", "Bootstrap"],
      demoUrl: "https://homegear-store.vercel.app",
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