/* ============================================================
   Contenu propre à school.inpowher.org.
   Les parcours viennent de content.ts — on ne les redéfinit pas ici.
   ============================================================ */

export interface FormationEcole {
  titre: string;
  objectif: string;
  evaluation: string;
  debouches: string;
}

export const FORMATIONS_ECOLE: FormationEcole[] = [
  {
    titre: "Lancer et développer une marque rentable de A à Z",
    objectif: "Créer et positionner une marque qui génère des revenus dès les 90 premiers jours",
    evaluation: "Étude de cas + pitch de marque devant jury",
    debouches: "Lancer son activité, freelance, agence",
  },
  {
    titre: "Business Marketing",
    objectif: "Construire une stratégie marketing complète pour développer sa clientèle",
    evaluation: "Plan marketing opérationnel sur 3 mois",
    debouches: "Consultante marketing, responsable acquisition",
  },
  {
    titre: "Apprendre à vendre",
    objectif: "Maîtriser la vente consultative et convertir ses prospects en clientes",
    evaluation: "Simulation de vente enregistrée + débriefing",
    debouches: "Commerciale, fondatrice, business developer",
  },
  {
    titre: "E-commerce & AI Commerce",
    objectif: "Lancer et piloter une boutique en ligne rentable avec l'aide de l'IA",
    evaluation: "Boutique en ligne opérationnelle avec premières ventes",
    debouches: "E-commerçante, marque propre, retail en ligne",
  },
  {
    titre: "AI & Automatisation for Business",
    objectif: "Automatiser ses processus et intégrer l'IA pour gagner en temps et en rentabilité",
    evaluation: "Dossier de mise en place d'un workflow automatisé",
    debouches: "Consultante IA, ops manager, fondatrice tech",
  },
  {
    titre: "Trouver sa zone de génie professionnelle",
    objectif: "Identifier ses talents uniques pour construire une offre alignée et différenciante",
    evaluation: "Portrait de génie + offre de services définie",
    debouches: "Reconversion, création d'activité, coaching",
  },
  {
    titre: "Bilan de compétences entrepreneuriales",
    objectif: "Évaluer ses forces, identifier ses axes de développement et planifier sa progression",
    evaluation: "Rapport de bilan + plan d'action personnalisé",
    debouches: "Repositionnement, pivot, montée en compétences",
  },
  {
    titre: "Image de marque & Réseaux sociaux",
    objectif: "Construire une présence en ligne cohérente et attirer sa clientèle cible",
    evaluation: "Audit de présence + stratégie éditoriale 90 jours",
    debouches: "Community manager, créatrice de contenu, fondatrice",
  },
  {
    titre: "PELA — Prise de parole, Éloquence, Leadership & Assertivité",
    objectif: "Prendre la parole avec impact, affirmer son leadership et convaincre en public",
    evaluation: "Intervention live devant groupe + feedback structuré",
    debouches: "Speaker, dirigeante, formatrice, mentor",
  },
  {
    titre: "Devenir business coach",
    objectif: "Acquérir les outils et la posture pour accompagner d'autres entrepreneures",
    evaluation: "Session de coaching enregistrée + supervision",
    debouches: "Coach certifiée, consultante, formatrice InPowher",
  },
  {
    titre: "Lancer un projet Tech",
    objectif: "Concevoir et piloter un projet tech sans être développeuse — de l'idée au MVP",
    evaluation: "Présentation de MVP + roadmap produit",
    debouches: "Fondatrice tech, product manager, startupeuse",
  },
];

export const PEDAGOGIE_ECOLE: { titre: string; texte: string }[] = [
  {
    titre: "On part de ce que tu dois savoir faire",
    texte:
      "Chaque module est construit à l'envers : on définit d'abord le résultat que tu dois obtenir, et le contenu vient après.",
  },
  {
    titre: "Tu décides, tu ne regardes pas",
    texte:
      "On travaille sur des situations réelles — les tiennes et celles d'autres entrepreneures. Tu tranches, tu argumentes.",
  },
  {
    titre: "Chaque séance produit quelque chose",
    texte:
      "Tu ne repars jamais avec seulement des notes. Un livrable par module, utilisable le lendemain.",
  },
  {
    titre: "Tu arrives avec ton expérience",
    texte:
      "Tu n'es pas une étudiante. Tu as déjà vécu, travaillé, essuyé des échecs — et ça compte.",
  },
  {
    titre: "On valide sur la maîtrise, pas sur la présence",
    texte:
      "Tu avances quand une compétence est acquise et démontrée, pas quand les heures sont passées.",
  },
  {
    titre: "Celles qui enseignent l'ont fait",
    texte:
      "Chaque intervenante a construit ce qu'elle enseigne — pas lu dessus. On choisit sur le résultat obtenu.",
  },
];

export interface PlateformeEcole {
  nom: string;
  theme: string;
  desc: string;
}

/** Les bibliothèques de référence, ouvertes avec l'espace membre. */
export const PLATEFORMES_ECOLE: PlateformeEcole[] = [
  {
    nom: "TikTok for Business",
    theme: "Marketing",
    desc: "Le centre de formation officiel de TikTok : créatifs, enchères, mesure. Pour la publicité vidéo courte.",
  },
  {
    nom: "Pinterest for Business",
    theme: "Marketing",
    desc: "Épingles, catalogue produit et publicité Pinterest. Le levier visuel que l'e-commerce sous-exploite.",
  },
  {
    nom: "Meta Blueprint",
    theme: "Marketing",
    desc: "La certification officielle Facebook et Instagram : structure de compte, audiences, mesure.",
  },
  {
    nom: "Google Skillshop",
    theme: "Marketing",
    desc: "Google Ads et Google Analytics par Google. Campagnes de recherche et lecture du trafic.",
  },
  {
    nom: "Canva Design School",
    theme: "Système",
    desc: "Créer des visuels professionnels pour ses réseaux et ses supports, sans compétence technique.",
  },
  {
    nom: "LinkedIn Learning",
    theme: "Mindset",
    desc: "Catalogue business, leadership et management. Utile quand on structure une équipe.",
  },
  {
    nom: "Notion",
    theme: "Système",
    desc: "Trames et modèles pour structurer son business, piloter ses projets et gagner en clarté.",
  },
  {
    nom: "Zapier",
    theme: "Système",
    desc: "Connecter ses outils entre eux et automatiser les tâches répétitives. Zéro ligne de code.",
  },
  {
    nom: "Bibliothèque IA InPowher",
    theme: "IA",
    desc: "Notre sélection de prompts, d'outils et de workflows IA, testés sur nos propres opérations.",
  },
];

export const FINANCEMENT_ECOLE: { nom: string; desc: string }[] = [
  {
    nom: "CPF",
    desc: "Selon la formation et le dispositif de l'organisme porteur, ton compte personnel de formation peut être mobilisé. On vérifie ton éligibilité avant l'inscription.",
  },
  {
    nom: "OPCO",
    desc: "Dirigeante assimilée salariée, gérante, ou employeuse : ton opérateur de compétences peut prendre en charge tout ou partie du coût.",
  },
  {
    nom: "France Travail",
    desc: "En reconversion ou en recherche d'emploi, des aides individuelles à la formation existent. Elles s'instruisent avec ton conseiller, avant l'entrée en formation.",
  },
  {
    nom: "Aides régionales",
    desc: "Plusieurs régions financent la formation des créatrices d'entreprise. Le dispositif et le montant dépendent de ton lieu d'activité.",
  },
  {
    nom: "Organisme porteur",
    desc: "InPowher passe par un organisme de formation déclaré, qui conventionne ta formation et émet les pièces que ton financeur réclame.",
  },
  {
    nom: "Paiement en plusieurs fois",
    desc: "Sans dispositif, l'école s'échelonne. Trois mensualités sans frais, ou un calendrier plus long si ta trésorerie le demande.",
  },
];
