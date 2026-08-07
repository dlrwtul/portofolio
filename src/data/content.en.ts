import type { ContentData } from "./types";

export const contentEn: ContentData = {
  profile: {
    name: "Ibrahima Lang Diop",
    role: "Full Stack Developer",
    tagline:
      "Microservice architectures, mission-critical platforms, and polished interfaces — from Senegal to Ivory Coast.",
    githubUsername: "dlrwtul",
    location: "Dakar, Senegal",
    email: "dibrahimalang@gmail.com",
    cvUrl: "/cv-ibrahima-lang-diop-en.pdf",
    bio: "Experienced Full Stack Developer specialized in Java Spring Boot, React.js, and Node.js. With solid expertise in microservice architecture and cloud deployments, I've contributed to high-stakes institutional projects — mission-critical applications in the oil & gas, mining, finance, and public sectors. Currently pursuing a Master's in Business Intelligence at UCAD.",
    socials: {
      github: "https://github.com/dlrwtul",
      linkedin: "https://www.linkedin.com/in/ibrahimlutwrld/",
      twitter: "https://x.com/ibrahimlutwrld",
      whatsapp: "https://wa.me/221776971084",
    },
  },

  skills: [
    { category: "Frontend", items: ["React.js", "Next.js", "Angular", "Flutter"] },
    {
      category: "Backend",
      items: ["Java (Spring Boot)", "Node.js (NestJS)", "PHP (Laravel, Symfony)"],
    },
    { category: "Architecture", items: ["Microservices", "Hexagonal architecture", "Keycloak"] },
    { category: "DevOps", items: ["Docker", "Kubernetes", "Jenkins", "CI/CD", "Bitbucket"] },
    { category: "Data / AI", items: ["Google Colab", "Jupyter Notebook", "R (igraph)"] },
  ],

  experience: [
    {
      company: "Inclusive IT",
      location: "Dakar, Sacré Cœur 3",
      role: "Full Stack Developer (Spring Boot)",
      period: "September 2023 — Present",
      current: true,
      bullets: [
        "Designed software architectures tailored to client needs (hexagonal architecture, microservices).",
        "Built critical features for the intermediation platform of the General Directorate of Hydrocarbons in Ivory Coast.",
        "Developed and deployed the mining-sector market intermediation platform for Ivory Coast's General Directorate of Local Content.",
        "Optimized a software solution for Senegal's National Committee for Local Content Monitoring (CNSCL).",
      ],
      tools: ["Java Spring Boot", "Keycloak", "Bitbucket", "Docker", "Kubernetes", "Jenkins"],
    },
    {
      company: "Transpay",
      location: "Dakar, Parcelles Assainies",
      role: "Full Stack Developer (NestJS, Laravel, Angular)",
      period: "April 2023 — September 2023",
      bullets: [
        "Designed a complete API for an enterprise resource management ERP.",
        "Built a parcel management application for Senegalese customs, cutting shipping times by 30%.",
        "Contributed to an e-commerce platform aimed at bringing the informal sector online.",
      ],
      tools: ["NestJS", "Laravel", "Angular", "Jenkins", "Docker"],
    },
    {
      company: "Afrika'Apps",
      location: "Full Remote",
      role: "JavaScript Developer (Next.js, MongoDB, Parse Server)",
      period: "January 2023 — April 2023",
      bullets: [
        "Built an e-commerce platform optimized for low-bandwidth connections, targeting emerging African markets.",
        "Designed the user interface and integrated full order and payment management.",
      ],
      tools: ["Next.js", "MongoDB", "Parse Server"],
    },
    {
      company: "Orange Finances Mobile Sénégal",
      location: "Cité Keur Gorgui, VDN",
      role: "Full Stack Developer (Angular, Laravel, Flutter)",
      period: "September 2022 — April 2023",
      bullets: [
        "Built solutions to strengthen B2B services and diversify Orange Money's offering.",
        "Designed a secure API enabling bill payments through the Orange Money app.",
        "Collaborated with partner teams to integrate critical features such as online transaction management.",
      ],
      tools: ["Laravel", "Angular", "Flutter", "GitHub", "Trello"],
    },
  ],

  education: [
    {
      school: "Cheikh Anta Diop University, Dakar",
      degree: "Master's in Business Intelligence — In progress",
      period: "October 2025 — Present",
    },
    {
      school: "Cheikh Anta Diop University, Dakar",
      degree: "Master's in Distributed Information Systems",
      period: "October 2024 — September 2025",
      mention: "High Honors",
    },
    {
      school: "Cheikh Hamidou Kane University, Dakar",
      degree: "Bachelor's in Computer Science & Application Development",
      period: "March 2023 — September 2024",
      mention: "Honors",
    },
    {
      school: "Sonatel Academy, Dakar, Mermoz",
      degree: "Professional Certification in Web & Mobile Development",
      period: "October 2021 — September 2022",
    },
  ],

  projects: [
    {
      title: "Local Content Platform — Hydrocarbons (Ivory Coast)",
      description:
        "Intermediation platform for Ivory Coast's General Directorate of Hydrocarbons, ensuring secure and reliable data management for a high-stakes institutional sector.",
      tags: ["Java Spring Boot", "Microservices", "Keycloak", "Docker"],
      liveUrl: "https://intermediation.contenulocal.dgh.energie.gouv.ci/",
      featured: true,
    },
    {
      title: "Residel",
      description:
        "Property management application that simplifies tracking assets and communicating with tenants. Project lead and lead developer.",
      tags: ["Next.js", "React", "Lead Dev"],
      liveUrl: "https://residel.vercel.app/",
      featured: true,
    },
    {
      title: "CNSCL Platform",
      description:
        "Intermediation and paperless-procedures platform for Senegal's National Committee for Local Content Monitoring.",
      tags: ["Spring Boot", "Security", "Kubernetes"],
      liveUrl: "https://plateforme.cnscl.sn/#/login",
    },
    {
      title: "Yamp Store",
      description:
        "E-commerce platform optimized for low-bandwidth connections, targeting emerging African markets.",
      tags: ["Next.js", "MongoDB", "Parse Server"],
      liveUrl: "https://yamp.store/home/seller",
    },
    {
      title: "DEC Learning",
      description:
        "E-learning app with interactive modules and mobile-optimized navigation, built for a client. Lead developer.",
      tags: ["E-learning", "Mobile", "Lead Dev"],
      liveUrl: "https://apps.apple.com/fr/app/dec-learning/id6446652098",
    },
    {
      title: "FayPass",
      description:
        "Digital ticketing solution with integrated payments for the intercity transport sector. Co-founder.",
      tags: ["Fintech", "Ticketing", "Co-founder"],
    },
    {
      title: "Businessal",
      description:
        "Sales-management ERP for SMBs, with real-time analytics tools to boost productivity. Project lead and lead developer.",
      tags: ["ERP", "Analytics", "Lead Dev"],
    },
  ],
};
