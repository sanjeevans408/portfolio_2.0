const certificates = require("./certificates.json");

module.exports = {
  name: "Sanjeevan M",
  roles: ["Full Stack Developer", "AI Developer", "Python Developer", "Data Analyst"],
  tagline: "Building intelligent software with modern technologies.",
  objective:
    "Results-driven Computer Science undergraduate (Anna University, 2027) with hands-on production experience in React.js, Node.js, Python, Flask, and FastAPI. Proven track record through internships at Infotact Solutions and Tech Vedhu, freelance client deliveries on Fiverr, and multiple shipped AI-powered web applications.",
  bio: "Computer Science Engineering student (Anna University, 2027) focused on full stack development, artificial intelligence, automation, data analytics, and modern web experiences.",
  location: "Bargur, Tamil Nadu, India",
  education: "B.E Computer Science at PSV College of Engineering & Technology (Anna University)",
  cgpa: "7.77",
  graduationYear: "2027",
  stats: {
    projects: "20+",
    certificates: String(certificates.length),
    technologies: "25+",
    yearsExperience: "2+",
  },
  certificates: certificates.map(({ title, organization, date, category }) => ({
    title, organization, date, category,
  })),
  contact: {
    email: "sanjeevan28060@gmail.com",
    phone: "+91 9047332065",
    github: "https://github.com/sanjeevans408",
    linkedin: "https://www.linkedin.com/in/sanjeevantech",
    fiverr: "https://www.fiverr.com/s/38DQkVV",
    twitter: "https://x.com/SanjeevanS19400",
    resume: "/documents/Sanjeevan_Resume_ATS.pdf",
  },
  experience: [
    {
      title: "Full Stack Development Intern",
      company: "Tech Vedhu Pvt. Ltd.",
      period: "Sep – Nov 2025",
      location: "Bengaluru",
      bullets: [
        "Built responsive web apps with React.js, Node.js, HTML/CSS, and MySQL/MongoDB; integrated REST APIs and backend logic.",
        "Applied version control with Git/GitHub and followed industry coding standards in a collaborative team environment.",
      ],
    },
    {
      title: "Python Development Intern",
      company: "Infotact Solutions",
      period: "Dec 2025 – Mar 2026",
      bullets: [
        "Developed Python applications using OOP, data structures, file handling, and exception handling for real-world assignments.",
        "Delivered documented, production-ready code and improved debugging and problem-solving through structured internship projects.",
      ],
    },
  ],
  skills: {
    frontend: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript (ES6+)"],
    backend: ["Node.js", "Flask", "FastAPI", "REST APIs", "WebSockets", "SSE", "Python"],
    databases: ["MySQL", "MongoDB Atlas", "PostgreSQL"],
    aiMl: ["Scikit-learn", "XGBoost", "LangChain", "NVIDIA NIM API", "RAG", "Pandas", "NumPy"],
    toolsDevops: ["Git", "GitHub", "Docker", "Streamlit", "n8n", "Render", "GitHub Pages"],
  },
  services: [
    "Portfolio websites",
    "Full stack development",
    "AI chatbots",
    "Automation",
    "Dashboards",
    "REST APIs",
    "React apps",
    "Bug fixes and optimization",
  ],
  projects: [
    {
      title: "AssetFlow",
      description:
        "Enterprise asset management system with RBAC, async APIs, JWT authentication, and real-time WebSocket notifications.",
      tech: ["FastAPI", "SQLAlchemy", "WebSocket", "React", "Vite", "JWT"],
    },
    {
      title: "Nemo — AI Chatbot",
      description:
        "AI chatbot with real-time SSE streaming using NVIDIA NIM API and Flask backend. Mobile-first dark-theme UI.",
      tech: ["NVIDIA NIM API", "Flask", "LLM", "Python", "SSE"],
    },
    {
      title: "Pingback — Real-Time Chat",
      description:
        "Multi-user real-time group chat with WebSocket messaging and live delivery. Deployed on Render.",
      tech: ["Flask-SocketIO", "MongoDB Atlas", "JavaScript"],
    },
    {
      title: "IPL Win Predictor",
      description:
        "ML ensemble win-probability engine with 10,000+ Monte Carlo scenarios per match and interactive HTML dashboard.",
      tech: ["XGBoost", "Random Forest", "Monte Carlo", "Python", "Pandas"],
    },
    {
      title: "Web Scraper EXTRACT/01",
      description:
        "Browser-based scraper UI with live data extraction and CSV export, hosted on GitHub Pages.",
      tech: ["ScraperAPI", "JavaScript", "HTML/CSS"],
    },
    {
      title: "Gym Management System",
      description:
        "Complete gym website with membership management and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
    },
  ],
};
