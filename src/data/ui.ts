export type UiStrings = {
  nav: {
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    ariaGithub: string;
    ariaLinkedin: string;
    ariaTwitter: string;
    ariaEmail: string;
    ariaWhatsapp: string;
    ariaTheme: string;
  };
  hero: {
    badge: string;
    roles: string[];
    greetingPrefix: string;
    ctaProjects: string;
    ctaGithub: string;
    ctaCv: string;
  };
  sections: {
    projects: { eyebrow: string; title: string };
    experience: { eyebrow: string; title: string; formation: string; current: string };
    skills: { eyebrow: string; title: string };
    githubStats: { eyebrow: string; title: string };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      scanQr: string;
      whatsappCta: string;
    };
  };
  notFoundPage: { eyebrow: string; title: string; description: string; cta: string };
  projectCard: { code: string; demo: string };
  footer: { builtWith: string };
  terminal: {
    welcomeBefore: string;
    welcomeMiddle: string;
    welcomeAfter: string;
    help: string;
    rows: { cmd: string; desc: string }[];
    labels: { name: string; role: string; location: string };
    contactLabels: { email: string; github: string; linkedin: string; twitter: string; whatsapp: string };
    githubOpening: string;
    hireMe: string;
    hireMeSuffix: string;
    cvDownloading: string;
    notFoundPrefix: string;
    notFoundSuffix: string;
    dateLocale: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    esc: string;
    tip: string;
    goToProjects: string;
    goToExperience: string;
    goToSkills: string;
    goToContact: string;
    themeToLight: string;
    themeToDark: string;
    copyEmail: string;
    copyEmailDone: string;
    openGithub: string;
    openLinkedin: string;
    openWhatsapp: string;
    downloadCv: string;
  };
  langToggle: { label: string };
};

export const ui: Record<"fr" | "en", UiStrings> = {
  fr: {
    nav: {
      projects: "Projets",
      experience: "Expérience",
      skills: "Compétences",
      contact: "Contact",
      ariaGithub: "GitHub",
      ariaLinkedin: "LinkedIn",
      ariaTwitter: "X (Twitter)",
      ariaEmail: "Email",
      ariaWhatsapp: "WhatsApp",
      ariaTheme: "Basculer le thème clair/sombre",
    },
    hero: {
      badge: "👋 disponible pour de nouveaux projets",
      roles: [
        "Développeur Full-Stack",
        "Créateur d'interfaces",
        "Contributeur open-source",
        "Résolveur de bugs récalcitrants",
      ],
      greetingPrefix: "Salut, je suis",
      ctaProjects: "Voir mes projets",
      ctaGithub: "GitHub",
      ctaCv: "Télécharger mon CV",
    },
    sections: {
      projects: { eyebrow: "Travaux", title: "Projets sélectionnés" },
      experience: {
        eyebrow: "Parcours",
        title: "Expérience",
        formation: "Formation",
        current: "actuel",
      },
      skills: { eyebrow: "Boîte à outils", title: "Compétences" },
      githubStats: { eyebrow: "Live depuis GitHub", title: "Activité open-source" },
      contact: {
        eyebrow: "Un projet en tête ?",
        title: "Discutons-en.",
        description:
          "Ouvert aux opportunités, aux collaborations open-source et aux idées un peu folles.",
        scanQr: "Scanner pour ouvrir sur mobile",
        whatsappCta: "Discuter sur WhatsApp",
      },
    },
    notFoundPage: {
      eyebrow: "Erreur 404",
      title: "Page introuvable",
      description: "Cette route n'existe pas — ou a été déplacée. Tapez `cd ~` pour rentrer.",
      cta: "Retour à l'accueil",
    },
    projectCard: { code: "Code", demo: "Démo" },
    footer: { builtWith: "construit avec Next.js, déployé sur GitHub Pages." },
    terminal: {
      welcomeBefore: "Bienvenue sur le portfolio de",
      welcomeMiddle: ". Tapez",
      welcomeAfter: "pour voir les commandes disponibles.",
      help: "Commandes disponibles :",
      rows: [
        { cmd: "whoami", desc: "à propos de moi" },
        { cmd: "skills", desc: "compétences techniques" },
        { cmd: "projects", desc: "liste de projets" },
        { cmd: "experience", desc: "parcours professionnel" },
        { cmd: "education", desc: "formation académique" },
        { cmd: "contact", desc: "comment me joindre" },
        { cmd: "cv", desc: "télécharger mon CV (PDF)" },
        { cmd: "github", desc: "ouvrir mon profil GitHub" },
        { cmd: "sudo hire-me", desc: "🤫" },
        { cmd: "clear", desc: "vider le terminal" },
      ],
      labels: { name: "Nom", role: "Rôle", location: "Localisation" },
      contactLabels: {
        email: "email",
        github: "github",
        linkedin: "linkedin",
        twitter: "twitter",
        whatsapp: "whatsapp",
      },
      githubOpening: "Ouverture de github.com/",
      hireMe: "Permission accordée. Envoie un email à",
      hireMeSuffix: "— réponse rapide garantie ⚡",
      cvDownloading: "Téléchargement du CV en cours…",
      notFoundPrefix: "command not found:",
      notFoundSuffix: "Tapez",
      dateLocale: "fr-FR",
    },
    commandPalette: {
      placeholder: "Tape une commande…",
      empty: "Aucune commande trouvée.",
      esc: "esc",
      tip: "astuce : ⌘K ou Ctrl+K pour rouvrir cette palette n'importe où",
      goToProjects: "Aller à Projets",
      goToExperience: "Aller à Expérience",
      goToSkills: "Aller à Compétences",
      goToContact: "Aller à Contact",
      themeToLight: "Passer en mode clair",
      themeToDark: "Passer en mode sombre",
      copyEmail: "Copier l'adresse email",
      copyEmailDone: "Email copié ✓",
      openGithub: "Ouvrir GitHub",
      openLinkedin: "Ouvrir LinkedIn",
      openWhatsapp: "Ouvrir WhatsApp",
      downloadCv: "Télécharger le CV",
    },
    langToggle: { label: "EN" },
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      ariaGithub: "GitHub",
      ariaLinkedin: "LinkedIn",
      ariaTwitter: "X (Twitter)",
      ariaEmail: "Email",
      ariaWhatsapp: "WhatsApp",
      ariaTheme: "Toggle light/dark theme",
    },
    hero: {
      badge: "👋 available for new projects",
      roles: [
        "Full-Stack Developer",
        "Interface builder",
        "Open-source contributor",
        "Stubborn bug solver",
      ],
      greetingPrefix: "Hi, I'm",
      ctaProjects: "See my projects",
      ctaGithub: "GitHub",
      ctaCv: "Download my resume",
    },
    sections: {
      projects: { eyebrow: "Work", title: "Selected projects" },
      experience: {
        eyebrow: "Background",
        title: "Experience",
        formation: "Education",
        current: "current",
      },
      skills: { eyebrow: "Toolbox", title: "Skills" },
      githubStats: { eyebrow: "Live from GitHub", title: "Open-source activity" },
      contact: {
        eyebrow: "Got a project in mind?",
        title: "Let's talk.",
        description: "Open to opportunities, open-source collaborations, and slightly wild ideas.",
        scanQr: "Scan to open on mobile",
        whatsappCta: "Chat on WhatsApp",
      },
    },
    notFoundPage: {
      eyebrow: "404 error",
      title: "Page not found",
      description: "This route doesn't exist — or moved. Type `cd ~` to head back.",
      cta: "Back to home",
    },
    projectCard: { code: "Code", demo: "Demo" },
    footer: { builtWith: "built with Next.js, deployed on GitHub Pages." },
    terminal: {
      welcomeBefore: "Welcome to",
      welcomeMiddle: "'s portfolio. Type",
      welcomeAfter: "to see available commands.",
      help: "Available commands:",
      rows: [
        { cmd: "whoami", desc: "about me" },
        { cmd: "skills", desc: "technical skills" },
        { cmd: "projects", desc: "project list" },
        { cmd: "experience", desc: "work history" },
        { cmd: "education", desc: "academic background" },
        { cmd: "contact", desc: "how to reach me" },
        { cmd: "cv", desc: "download my resume (PDF)" },
        { cmd: "github", desc: "open my GitHub profile" },
        { cmd: "sudo hire-me", desc: "🤫" },
        { cmd: "clear", desc: "clear the terminal" },
      ],
      labels: { name: "Name", role: "Role", location: "Location" },
      contactLabels: {
        email: "email",
        github: "github",
        linkedin: "linkedin",
        twitter: "twitter",
        whatsapp: "whatsapp",
      },
      githubOpening: "Opening github.com/",
      hireMe: "Permission granted. Send an email to",
      hireMeSuffix: "— fast reply guaranteed ⚡",
      cvDownloading: "Downloading resume…",
      notFoundPrefix: "command not found:",
      notFoundSuffix: "Type",
      dateLocale: "en-US",
    },
    commandPalette: {
      placeholder: "Type a command…",
      empty: "No command found.",
      esc: "esc",
      tip: "tip: ⌘K or Ctrl+K to reopen this palette anywhere",
      goToProjects: "Go to Projects",
      goToExperience: "Go to Experience",
      goToSkills: "Go to Skills",
      goToContact: "Go to Contact",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      copyEmail: "Copy email address",
      copyEmailDone: "Email copied ✓",
      openGithub: "Open GitHub",
      openLinkedin: "Open LinkedIn",
      openWhatsapp: "Open WhatsApp",
      downloadCv: "Download resume",
    },
    langToggle: { label: "FR" },
  },
};
