export const profile = {
  name: "Ibrahima Lang Diop",
  role: "Développeur Full Stack",
  tagline:
    "Architectures microservices, plateformes critiques et interfaces soignées — du Sénégal à la Côte d'Ivoire.",
  githubUsername: "dlrwtul",
  location: "Dakar, Sénégal",
  email: "dibrahimalang@gmail.com",
  bio: "Développeur Full Stack expérimenté, spécialisé en Java Spring Boot, React.js et Node.js. Fort d'une expertise solide dans la conception d'architectures microservices et le déploiement de solutions sur le cloud, j'ai contribué à des projets à fort enjeu institutionnel — des applications critiques dans les secteurs des hydrocarbures, des mines, de la finance et des services publics. Actuellement en Master 2 Business Intelligence à l'UCAD.",
  socials: {
    github: "https://github.com/dlrwtul",
    linkedin: "https://www.linkedin.com/in/ibrahimlutwrld/",
    twitter: "https://x.com/ibrahimlutwrld",
  },
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Angular", "Flutter"],
  },
  {
    category: "Backend",
    items: ["Java (Spring Boot)", "Node.js (NestJS)", "PHP (Laravel, Symfony)"],
  },
  {
    category: "Architecture",
    items: ["Microservices", "Architecture hexagonale", "Keycloak"],
  },
  {
    category: "DevOps",
    items: ["Docker", "Kubernetes", "Jenkins", "CI/CD", "Bitbucket"],
  },
  {
    category: "Data / IA",
    items: ["Google Colab", "Jupyter Notebook", "R (igraph)"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Plateforme du Contenu Local — Hydrocarbures (Côte d'Ivoire)",
    description:
      "Plateforme d'intermédiation pour la Direction Générale des Hydrocarbures de Côte d'Ivoire, assurant une gestion sécurisée et performante des données pour un secteur à fort enjeu institutionnel.",
    tags: ["Java Spring Boot", "Microservices", "Keycloak", "Docker"],
    liveUrl: "https://intermediation.contenulocal.dgh.energie.gouv.ci/",
    featured: true,
  },
  {
    title: "Residel",
    description:
      "Application de gestion immobilière pour simplifier le suivi des biens et la communication avec les locataires. Chef de projet et Lead Développeur.",
    tags: ["Next.js", "React", "Lead Dev"],
    liveUrl: "https://residel.vercel.app/",
    featured: true,
  },
  {
    title: "Plateforme CNSCL",
    description:
      "Plateforme d'intermédiation et de dématérialisation des procédures pour le Comité National de Suivi du Contenu Local au Sénégal.",
    tags: ["Spring Boot", "Sécurité", "Kubernetes"],
    liveUrl: "https://plateforme.cnscl.sn/#/login",
  },
  {
    title: "Yamp Store",
    description:
      "Plateforme e-commerce optimisée pour les connexions limitées, ciblant les marchés émergents en Afrique.",
    tags: ["Next.js", "MongoDB", "Parse Server"],
    liveUrl: "https://yamp.store/home/seller",
  },
  {
    title: "DEC Learning",
    description:
      "Application d'e-learning avec modules interactifs et navigation optimisée pour le mobile, développée pour un client. Lead Développeur.",
    tags: ["E-learning", "Mobile", "Lead Dev"],
    liveUrl: "https://apps.apple.com/fr/app/dec-learning/id6446652098",
  },
  {
    title: "FayPass",
    description:
      "Solution de ticketing digital avec paiement intégré pour le secteur du transport interurbain. Co-fondateur.",
    tags: ["Fintech", "Ticketing", "Co-fondateur"],
  },
  {
    title: "Businessal",
    description:
      "ERP de gestion des ventes pour les PME, intégrant des outils d'analyse en temps réel pour améliorer la productivité. Chef de projet et Lead Développeur.",
    tags: ["ERP", "Analytics", "Lead Dev"],
  },
];
