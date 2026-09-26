export const portfolioData = {
  personal: {
    name: "Abhijith Sivadas",
    title: "Full Stack Developer",
    subtitle: "MERN Stack Specialist & Modern Web Engineer",
    bio: "Highly motivated Full Stack Developer specializing in the MERN stack and JavaScript architecture, with a strong focus on building responsive and scalable web applications. Proficient in React.js, Node.js, Express.js, and MongoDB. Experienced in the full application lifecycle, utilizing modern version control, cloud deployment, and Linux environments to deliver robust software solutions.",
    location: "Alappuzha, Kerala, India",
    languages: "English, Malayalam, Hindi, Tamil",
    email: "abhijithsivadas01@gmail.com",
    phone: "+91-8606802129",
    avatar: "./me.jpeg",
    github: "https://github.com/xm343",
    linkedin: "https://www.linkedin.com/in/abhijith-sivadas-a8a922385",
    status: "Available for Full-time Roles & Projects",
  },
  
  metrics: [
    { label: "Core Focus", value: "MERN Stack" },
    { label: "Environment", value: "Linux Native" },
    { label: "Deployment", value: "AWS & Cloud" },
    { label: "Architecture", value: "REST & SPA" },
  ],

  skillCategories: [
    {
      name: "Frontend Development",
      description: "Crafting reactive, performant, and responsive interfaces",
      skills: [
        { name: "React.js", level: "Advanced" },
        { name: "JavaScript (ES6+)", level: "Advanced" },
        { name: "HTML5 & CSS3", level: "Expert" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "Responsive UI/UX", level: "Expert" },
        { name: "Component Lifecycle & Hooks", level: "Advanced" },
      ],
    },
    {
      name: "Backend & APIs",
      description: "Architecting reliable servers, routing, and APIs",
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express.js", level: "Advanced" },
        { name: "RESTful API Design", level: "Advanced" },
        { name: "Middleware & Authentication", level: "Intermediate" },
        { name: "Server Configuration", level: "Intermediate" },
      ],
    },
    {
      name: "Databases & Storage",
      description: "Data modeling, schema design, and query optimization",
      skills: [
        { name: "MongoDB", level: "Advanced" },
        { name: "Mongoose ODM", level: "Advanced" },
        { name: "CRUD Architecture", level: "Expert" },
        { name: "Database Indexing & Queries", level: "Intermediate" },
      ],
    },
    {
      name: "Tools, DevOps & Systems",
      description: "Modern workflows, cloud infrastructure, and OS tooling",
      skills: [
        { name: "Git & GitHub", level: "Advanced" },
        { name: "Linux (Fedora, Debian & Arch)", level: "Advanced" },
        { name: "AWS Cloud", level: "Intermediate" },
        { name: "SSH & Remote Administration", level: "Intermediate" },
        { name: "VSCodium / VS Code", level: "Advanced" },
        { name: "Vite & Modern Tooling", level: "Advanced" },
      ],
    },
  ],

  projects: [
    {
      id: "xeroxify",
      title: "Xeroxify",
      tagline: "Full Stack Web Application",
      description: "A comprehensive production-grade web application architected with MongoDB, Express.js, React.js, and Node.js. Implemented an interactive frontend paired with a robust backend architecture for a seamless and engaging user experience.",
      keyFeatures: [
        "End-to-end MERN stack implementation with decoupled frontend and backend",
        "Robust REST API endpoints with Express and MongoDB data persistence",
        "Reactive user interfaces with state management and dynamic UI rendering",
        "Optimized network requests and cloud deployment readiness"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
      githubUrl: "https://github.com/xm343/XERO",
      liveUrl: "https://xeroxify.online/",
      featured: true,
      category: "Full Stack",
      gradient: "from-blue-600 via-indigo-600 to-purple-600"
    },
    {
      id: "monsters-rolodex",
      title: "Monsters Rolodex",
      tagline: "Dynamic Frontend React App",
      description: "A responsive frontend web application built in React for dynamic searching and instantaneous profile filtering. Utilizes React state, props, and lifecycle management to optimize component re-renders.",
      keyFeatures: [
        "Instant real-time search filtering with zero latency",
        "Modular functional React components with hooks",
        "Clean responsive card grid layout adapting to all mobile and desktop screens",
        "Live deployment on GitHub Pages"
      ],
      technologies: ["React.js", "JavaScript (ES6+)", "CSS3", "GitHub Pages", "REST Integration"],
      githubUrl: "https://github.com/xm343/monsters",
      liveUrl: "https://xm343.github.io/monsters/",
      featured: true,
      category: "Frontend",
      gradient: "from-emerald-500 via-teal-600 to-cyan-600"
    },
    {
      id: "linux-cloud-stack",
      title: "Linux & Cloud Infrastructure",
      tagline: "DevOps & System Configuration",
      description: "Custom Linux (Fedora, Debian, Arch) development and deployment environment with AWS EC2 instances, secure SSH keys, automated bash deployment scripts, and Git workflows.",
      keyFeatures: [
        "Configured secure remote access with SSH key management",
        "AWS EC2 instance provisioning and Node.js process management",
        "Fedora, Debian, and Arch Linux environment configuration for software development",
        "Automated Git-based deployment pipelines"
      ],
      technologies: ["Linux (Fedora/Debian/Arch)", "AWS", "SSH", "Bash", "Git"],
      githubUrl: "https://github.com/xm343",
      liveUrl: null,
      featured: false,
      category: "DevOps & Systems",
      gradient: "from-amber-500 via-orange-600 to-red-600"
    }
  ],

  education: [
    {
      degree: "Higher Secondary Education (Plus Two)",
      institution: "State Board, Kerala, India",
      status: "Completed",
      description: "Foundational academic background with an emphasis on science and analytical thinking.",
    },
    {
      degree: "Self-Directed Software Engineering & Full Stack Specialization",
      institution: "Modern Web & Open Source Ecosystem",
      status: "Active & Ongoing",
      description: "Hands-on mastery of JavaScript/React, Node.js runtime, MongoDB schema modeling, REST architectures, and Linux system engineering.",
    }
  ]
};
