export const profile = {
  name: "Votre Nom",
  role: "Développeur Full-Stack",
  tagline: "Je conçois et construis des produits web rapides, soignés et un peu audacieux.",
  githubUsername: "dlrwtul",
  location: "Quelque part sur Terre",
  email: "dibrahimalang@gmail.com",
  bio: "Passionné par le code propre, les interfaces qui racontent une histoire, et les projets open-source. J'aime transformer des idées en produits utilisables.",
  socials: {
    github: "https://github.com/dlrwtul",
    linkedin: "https://www.linkedin.com/in/",
    twitter: "https://x.com/",
  },
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Langages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "REST/GraphQL"],
  },
  {
    category: "Outils",
    items: ["Git", "Docker", "GitHub Actions", "Vercel"],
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
    title: "Projet Phare",
    description:
      "Décris ici ton projet le plus impressionnant : le problème résolu, la stack utilisée, et l'impact obtenu.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/dlrwtul",
    liveUrl: "#",
    featured: true,
  },
  {
    title: "Outil CLI",
    description: "Un petit outil en ligne de commande qui automatise une tâche répétitive.",
    tags: ["Node.js", "CLI"],
    githubUrl: "https://github.com/dlrwtul",
  },
  {
    title: "API / Backend",
    description: "Une API REST ou GraphQL avec authentification et base de données.",
    tags: ["Express", "PostgreSQL"],
    githubUrl: "https://github.com/dlrwtul",
  },
  {
    title: "Expérience créative",
    description: "Un mini-projet fun : visualisation, jeu, ou expérimentation UI.",
    tags: ["Canvas", "Animation"],
    githubUrl: "https://github.com/dlrwtul",
  },
];
