// Projets informatiques (fiches rédigées à partir du code des dépôts GitHub).
// statut : "terminé" | "en cours" | "prototype". Ne jamais marquer "terminé" un projet en développement.
// afficher : false masque le projet tant que sa fiche n'est pas complète.
// demo / github : null si non disponible (le bouton n'est alors pas affiché).
// À FAIRE : remplacer les images par de vraies captures d'écran dans public/images/projets/.
export const projects = [
  {
    id: "formalive",
    nom: "FormaLive — Formations en salle interactives",
    image: "/images/projets/formalive.webp",
    probleme:
      "Pendant une formation, le formateur ne sait pas toujours qui a compris et qui a décroché. Les questions restent souvent sans réponse parce que personne n'ose les poser, et les participants ont du mal à suivre les diapos projetées au fond de la salle.",
    objectifs: [
      "Rendre les formations en salle vraiment interactives",
      "Permettre au formateur de voir en temps réel le niveau de compréhension du groupe",
      "Donner la parole à tous les participants, y compris de façon anonyme",
    ],
    fonctionnalites: [
      "Participants sans compte, par QR code : diaporama en direct sur le téléphone, retour en arrière et prise de notes",
      "« Météo de compréhension » sur chaque diapo : Compris, À revoir, Perdu",
      "Quiz, vrai/faux, questions ouvertes et auto-évaluations, avec une correction pour chacun",
      "Questions à la salle, anonymes si on le souhaite, avec des votes",
      "Tableau de bord formateur en temps réel : diapo en cours et suivante, minuteur, compréhension du groupe avec alerte si beaucoup décrochent",
      "Import de présentations PowerPoint, diaporama créé par l'IA à partir d'un texte et suggestions de questions de quiz",
      "Écran pour le vidéoprojecteur, feuille de présence en PDF, rapport de session et témoignages modérés",
      "Sécurité : tables fermées à l'accès public, jetons des participants hachés, données personnelles visibles uniquement par le formateur",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL (Supabase)",
      "Prisma",
      "Supabase Realtime",
      "IA (Gemini / Claude)",
      "Vercel",
    ],
    role: "Conception et développement complet",
    statut: "terminé",
    demo: "https://formalive.vercel.app",
    github: "https://github.com/KOUAKOU-FRANCK/formalive",
    vedette: true,
    afficher: true,
  },
  {
    id: "certificats-etat-civil",
    nom: "Gestion des certificats administratifs",
    image: "/images/projets/certificats-etat-civil.webp",
    probleme:
      "La Mairie de Port-Bouët délivre plusieurs types de certificats administratifs et doit suivre chaque demande, de la saisie à la délivrance.",
    objectifs: [
      "Centraliser les demandes de certificats dans un seul logiciel",
      "Produire des certificats PDF fiables et vérifiables",
      "Suivre l'activité des agents et du service",
    ],
    fonctionnalites: [
      "Sept types de certificats : vie, vie mineur, entretien, non-remariage, non-divorce et non-séparation de corps…",
      "Gestion des demandeurs et des enfants mineurs rattachés",
      "Génération des certificats en PDF avec QR code d'authentification",
      "Suivi du statut des demandes, recherche, modification et reconduction",
      "Statistiques globales et par agent, listes et exports",
      "Comptes agents avec rôles, changement et réinitialisation du mot de passe",
    ],
    technologies: ["PHP (POO)", "MySQL", "TCPDF", "PHP QR Code", "Bootstrap", "Chart.js", "jQuery"],
    role: "Conception et développement complet",
    statut: "terminé",
    demo: null,
    github: null, // Dépôt AUTRES-CERTICATIONS à nettoyer (base de données) avant de le relier
    vedette: true,
    afficher: true,
  },
  {
    id: "certificat-residence",
    nom: "Gestion des certificats de résidence",
    image: "/images/projets/certificat-residence.webp",
    probleme:
      "La Mairie de Port-Bouët délivre des certificats de résidence et doit pouvoir les établir rapidement, les retrouver et suivre l'activité du service.",
    objectifs: [
      "Accélérer la délivrance des certificats de résidence",
      "Centraliser et retrouver facilement les certificats délivrés",
      "Suivre l'activité du service par des statistiques",
    ],
    fonctionnalites: [
      "Connexion sécurisée des agents",
      "Saisie des demandes avec choix du quartier et de la rue",
      "Génération du certificat en PDF avec QR code",
      "Recherche, modification et reconduction d'un certificat",
      "Statistiques et graphiques par jour, semaine, mois et année",
    ],
    technologies: ["PHP", "MySQL", "PDO", "FPDF", "JavaScript", "CSS"],
    role: "Conception et développement complet",
    statut: "terminé",
    demo: null,
    github: null, // Dépôt à nettoyer (base de données) avant de le relier
    vedette: true,
    afficher: true,
  },
  {
    id: "finarchive",
    nom: "FINARCHIVE — Archivage des documents financiers",
    image: "/images/projets/finarchive.webp",
    probleme:
      "La Mairie de Port-Bouët doit conserver ses documents financiers (factures, pièces comptables, liquidations), les retrouver rapidement et faire valider chaque pièce par la direction.",
    objectifs: [
      "Centraliser et archiver les documents financiers en garantissant leur intégrité",
      "Mettre en place un circuit de validation traçable entre le comptable et le directeur",
      "Donner à la direction des tableaux de bord et des rapports",
    ],
    fonctionnalites: [
      "Dépôt de fichiers (PDF, Excel, Word, image) ou de documents scannés, avec empreinte SHA-256 pour vérifier qu'ils n'ont pas été modifiés",
      "Référence unique, catégories imbriquées, montant, fournisseur, numéro de facture, exercice fiscal et indicateur « confidentiel »",
      "Recherche plein texte, prévisualisation et téléchargement des fichiers",
      "Circuit de validation : brouillon → en attente → validé ou rejeté (commentaire obligatoire), avec historique et notifications",
      "Liquidations (montant en chiffres et en lettres, chapitre, article) imprimables et exportables en PDF",
      "Tableau de bord exportable en PDF, page Analytics et journal des accès aux documents",
    ],
    technologies: ["Laravel", "PHP", "MySQL"],
    role: "Conception et développement complet",
    statut: "en cours", // À confirmer avec Franck : terminé ?
    demo: null,
    github: null, // Le dépôt public ne contient pas encore le code
    vedette: true,
    afficher: true,
  },
  {
    id: "ma-mutuelle",
    nom: "Ma Mutuelle",
    image: "/images/projets/exemple.svg",
    probleme:
      "Une mutuelle communautaire a besoin de suivre les cotisations, les demandes d'aide et la communication avec ses membres.",
    objectifs: [
      "Donner à chaque membre un espace personnel",
      "Simplifier la gestion des cotisations et de l'entraide",
      "Fournir au bureau des rapports financiers",
    ],
    fonctionnalites: [
      "Connexion et inscription, profils membre et administrateur",
      "Cotisations avec preuve de paiement jointe et validation",
      "Demandes d'aide (entraide)",
      "Annonces, événements et notifications",
      "Rapports financiers téléchargeables",
    ],
    technologies: ["React", "Vite", "Supabase", "PHP", "MySQL"],
    role: "Conception et développement complet",
    statut: "terminé",
    demo: null,
    github: "https://github.com/KOUAKOU-FRANCK/APP-Ma-Mutuelle",
    vedette: true,
    afficher: true,
  },
  {
    id: "resto",
    nom: "Application de gestion de restaurant",
    image: "/images/projets/exemple.svg",
    probleme:
      "Un restaurant doit gérer ses commandes, réservations, stocks et son personnel avec des outils dispersés.",
    objectifs: [
      "Permettre aux clients de commander et réserver depuis leur téléphone",
      "Donner à chaque membre du personnel un espace adapté à son rôle",
      "Suivre le stock, les fournisseurs et le planning",
    ],
    fonctionnalites: [
      "Espace client : menu, commande sur place ou à emporter, suivi, réservation, avis",
      "Espace personnel par rôle : cuisine, serveur (plan de salle), manager",
      "Gestion du stock, des fournisseurs et des achats",
      "Planning et pointeuse du personnel",
      "API REST sécurisée par JWT",
    ],
    technologies: ["Flutter", "Node.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Docker"],
    role: "Conception et développement complet",
    statut: "terminé",
    demo: null,
    github: "https://github.com/KOUAKOU-FRANCK/resto",
    vedette: true,
    afficher: true,
  },
  {
    id: "monapp2",
    nom: "Gestionnaire de tâches mobile",
    image: "/images/projets/exemple.svg",
    probleme: "Organiser ses tâches quotidiennes et ne pas oublier les échéances.",
    objectifs: ["Lister et suivre ses tâches", "Recevoir des rappels"],
    fonctionnalites: [
      "Liste et détail des tâches",
      "Choix de la date et de l'heure",
      "Notifications de rappel",
      "Sauvegarde locale sur le téléphone",
    ],
    technologies: ["React Native", "Expo"],
    role: "Développement",
    statut: "prototype",
    demo: null,
    github: "https://github.com/KOUAKOU-FRANCK/MonApp2",
    vedette: false,
    afficher: false, // À confirmer : afficher ce projet ?
  },
];

export const visibleProjects = projects.filter((p) => p.afficher);
