export type LinkItem = { label: string; url: string };

export type PortfolioData = {
  about: {
    name: string;
    about: string;
    sgpa: string;
    focusAreas: string;
    resumeUrl: string;
  };
  education: {
    degreeName: string;
    percentage: string;
    collegeName: string;
    universityName: string;
    thingsLearned: string;
    startYear: string;
    endYear: string;
    additionalNote: string;
  }[];
  skills: {
    mainSkillHeader: string;
    subSkills: string[];
    percentage: number;
  }[];
  projects: {
    name: string;
    tagline: string;
    description: string;
    techStack: string[];
    startDate: string;
    endDate: string;
    gitLink: string;
    projectLink: string;
    extraLinks: LinkItem[]; // up to 2 extra links
    extraNote: string;
  }[];
  experience: {
    name: string;
    companyName: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    extraSection: string;
  }[];
  nextGen: {
    name: string;
    description: string;
    ytLink: string;
    gitLink: string;
    dailyUpdates: { date: string; topicDone: string; completed: boolean }[];
  };
  startups: {
    name: string;
    tagline: string;
    working: boolean;
    description: string;
    whatILearnt: string;
    links: LinkItem[]; // up to 2 links
    extraThings: string[]; // up to 2 extra notes
  }[];
  achievements: {
    name: string;
    description: string;
    link: string;
    extra: string;
  }[];
  socials: {
    github: string;
    linkedin: string;
    youtube: string;
    instagram: string;
    twitter: string;
  };
};

export const DEFAULT_PORTFOLIO: PortfolioData = {
  about: {
    name: "Sumit Lasulkar",
    about:
      "Full-Stack & AI Engineer building scalable web systems, multi-agent LLM workflows, and zero-trust security tools. Founder of the KDCGC ecosystem and creator of the Next-Gen Software Engineer series.",
    sgpa: "9.90 CGPA",
    focusAreas: "Full-Stack • AI/ML • System Design • Cybersecurity",
    resumeUrl: "/resume.pdf",
  },
  education: [
    {
      degreeName: "B.E. in Computer Engineering",
      percentage: "9.90 CGPA",
      collegeName: "Guru Gobind Singh College of Engineering & Research Centre (GCOERC), Nashik",
      universityName: "Savitribai Phule Pune University (SPPU)",
      thingsLearned: "DSA, Operating Systems, DBMS, Computer Networks, System Design, AI/ML",
      startYear: "2023",
      endYear: "2027",
      additionalNote: "Active technical speaker & project team lead.",
    },
  ],
  skills: [
    { mainSkillHeader: "Languages", subSkills: ["C++", "Python", "TypeScript", "JavaScript", "Java", "SQL"], percentage: 92 },
    { mainSkillHeader: "Full-Stack Web", subSkills: ["Next.js", "React.js", "Node.js", "Express.js", "FastAPI", "Tailwind CSS"], percentage: 90 },
    { mainSkillHeader: "AI & Machine Learning", subSkills: ["LLMs", "RAG", "LangChain", "NLP", "Deep Learning", "Scikit-learn"], percentage: 85 },
    { mainSkillHeader: "Data & Cloud Infra", subSkills: ["Firebase", "MongoDB", "MySQL", "Redis", "Docker", "Vercel"], percentage: 84 },
  ],
  projects: [
    {
      name: "AiOS Shield / SentinelAuth",
      tagline: "Zero-Trust MFA & Deep Packet Inspection Engine",
      description: "C++ kiosk-lock multi-factor authentication agent paired with an Isolation Forest DPI engine using PyDivert and Scapy.",
      techStack: ["C++", "Python", "PyDivert", "Scapy", "Scikit-learn"],
      startDate: "Jan 2026",
      endDate: "May 2026",
      gitLink: "https://github.com/sumitlasulkar",
      projectLink: "",
      extraLinks: [{ label: "", url: "" }, { label: "", url: "" }],
      extraNote: "Engineered for endpoint zero-trust security.",
    },
  ],
  experience: [
    {
      name: "Full-Stack Developer Intern",
      companyName: "Nexonica System Pvt. Ltd.",
      location: "Nashik / Remote",
      startDate: "Jan 2026",
      endDate: "Feb 2026",
      description: "Built production full-stack web MVPs using Next.js, TypeScript, and REST APIs.",
      extraSection: "Delivered modular UI components and optimized API latency.",
    },
    {
      name: "Coding & Robotics Instructor",
      companyName: "Edugenius Softwares LLP",
      location: "Nashik, India",
      startDate: "Jul 2026",
      endDate: "Present",
      description: "Teaching Python, AI/ML fundamentals, and robotics while building internal Next.js + Firebase portals.",
      extraSection: "",
    },
  ],
  nextGen: {
    name: "Next-Gen Software Engineer Series",
    description:
      "Open-source engineering roadmap and YouTube series covering Full-Stack Engineering, AI/ML, Git & TypeScript Core, PostgreSQL/Prisma, and System Design.",
    ytLink: "https://youtube.com",
    gitLink: "https://github.com/sumitlasulkar/Next-Gen-Software-Engineer",
    dailyUpdates: [
      { date: "2026-12-27", topicDone: "Engineering Fundamentals, ER Modeling & OpenAPI", completed: true },
      { date: "2026-12-28", topicDone: "Git & GitHub Workflow + Branching Strategy", completed: false },
    ],
  },
  startups: [
    {
      name: "KDCGC / AiOS",
      tagline: "B2B Software, AI Tools & Cybersecurity Services",
      working: true,
      description: "Service-based tech company delivering custom software, websites, mobile apps, AI tools, UI/UX, and cybersecurity.",
      whatILearnt: "Client discovery, scoping MVPs, zero-cost cloud architecture, and managing delivery timelines.",
      links: [{ label: "Website", url: "https://kdcgc.com" }, { label: "", url: "" }],
      extraThings: ["Parent brand for ThinkHatch & Right", "Active B2B service operations"],
    },
  ],
  achievements: [
    {
      name: "Published Research Review Paper (IRJMETS)",
      description: "Multi-Agent LLM Approaches for Career Guidance, Creator Collaboration & Startup Ecosystem.",
      link: "",
      extra: "Paper ID: IRJMETS81200018720 • Dec 2026",
    },
  ],
  socials: {
    github: "https://github.com/sumitlasulkar",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
    twitter: "",
  },
};