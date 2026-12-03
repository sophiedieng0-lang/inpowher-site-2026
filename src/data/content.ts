/* ============================================================
   InPowher · Contenu central
   Tout le copy et toutes les constantes du site sont ici.
   ============================================================ */

/* ---------- Constantes à brancher ---------- */
/**
 * Le webhook GoHighLevel / LeadConnector.
 * Chaque formulaire du site y dépose prenom, email, whatsapp, ressource,
 * consentement, type, parcours et date. C'est le workflow GHL qui crée le
 * contact, pose l'étiquette et envoie l'e-mail.
 */
export const WEBHOOK =
  "https://services.leadconnectorhq.com/hooks/lF0SxzMjHpxEWcla3w3I/webhook-trigger/3345c1ec-cfe3-460a-a8bc-aeccf31bd401";
export const ICLOSED_URL = "https://app.iclosed.io/e/INPOWHERSTUDIO/inpowher-acquisition";

/**
 * Le formulaire de candidature (LeadConnector / GoHighLevel).
 * Les réponses arrivent directement dans le CRM — rien à brancher côté site.
 * Pour changer de formulaire : remplace juste l'identifiant à la fin de l'URL.
 */
export const FORMULAIRE_URL = "https://api.leadconnectorhq.com/widget/form/BAT94fYWm3SNVAacQ1OT";
export const INSTAGRAM_URL = "https://www.instagram.com/inpowher/";

/** La chaîne WhatsApp — le canal où la communauté reçoit les annonces. */
export const WHATSAPP_CHAINE_URL = "https://whatsapp.com/channel/0029VaDShZaCBtx6uYMsY12w";

/** La page Luma — les lives et les ateliers, passés et à venir. */
export const LUMA_URL = "https://luma.com/user/inpowher";

/* Le bilan business vit sur son propre domaine. Le paramètre src dit depuis
   quel site la personne est arrivée. C'est ce qui permet de mesurer lequel
   des deux domaines remplit le questionnaire. */
export const BILAN_URL_SITE = "https://bilan.inpowher.org/?src=site";
export const BILAN_URL_ECOLE = "https://bilan.inpowher.org/?src=school";

/* Deux formulaires GoHighLevel, deux usages à ne pas confondre.
   CAPTURE_URL  : les outils offerts. On demande le contact, on donne l'outil.
   FORMULAIRE_URL : la candidature à un parcours ou à une formation.
   Mélanger les deux fausse le CRM : une curieuse qui télécharge une trame
   n'est pas une candidate, et elle ne doit pas recevoir la même suite. */
export const CAPTURE_URL = "https://api.leadconnectorhq.com/widget/form/kUHgUp6k2ULpkHNqscPq";

/**
 * Widget Instagram temps réel (behold.so).
 * 1. Crée un compte sur behold.so, connecte @inpowher
 * 2. Copie l'identifiant du flux et colle-le ici.
 * Tant que c'est vide, le site affiche une grille de secours.
 */
export const BEHOLD_FEED_ID = "mzF4jDw8Jqb9oqKcMz1f";

export const MEDIA = "/media";

/* ---------- Photos ---------- */
export const PHOTOS = {
  // Parcours — des femmes en action, pas des portes ni des chemins
  // ▸ REMPLACE CES 3 FICHIERS par tes photos, en gardant les mêmes noms :
  //   public/media/parcours/starther.jpg · scalher.jpg · nexther.jpg
  parcoursStarther: `${MEDIA}/parcours/starther.jpg`,
  parcoursScalher: `${MEDIA}/parcours/scalher.jpg`,
  parcoursNexther: `${MEDIA}/parcours/nexther.jpg`,

  // Hero accueil — bande de photos
  heroBande: [
    `${MEDIA}/images/hero-accueil/hero-03.jpg`,
    `${MEDIA}/images/hero-accueil/hero-13.jpg`,
    `${MEDIA}/images/experience/experience-01.jpg`,
    `${MEDIA}/images/hero-accueil/hero-16.jpg`,
  ],

  visages: [
    `${MEDIA}/images/hero-accueil/hero-02.jpg`,
    `${MEDIA}/images/hero-accueil/hero-06.jpg`,
    `${MEDIA}/images/hero-accueil/hero-09.jpg`,
    `${MEDIA}/images/hero-accueil/hero-11.jpg`,
    `${MEDIA}/images/hero-accueil/hero-13.jpg`,
    `${MEDIA}/images/hero-accueil/hero-15.jpg`,
    `${MEDIA}/images/experience/experience-01.jpg`,
  ],

  // Sophie / histoire — hero-02 est la photo que tu aimes ("Start With Yourself")
  sophieHero: `${MEDIA}/images/histoire-sophie/sophie-02.jpg`,
  sophie: [
    `${MEDIA}/images/histoire-sophie/sophie-06.jpg`,
    `${MEDIA}/images/histoire-sophie/sophie-08.jpg`,
    `${MEDIA}/images/histoire-sophie/sophie-04.jpg`,
    `${MEDIA}/images/histoire-sophie/sophie-05.jpg`,
    `${MEDIA}/images/histoire-sophie/sophie-03.jpg`,
    `${MEDIA}/images/histoire-sophie/sophie-02.jpg`,
  ],

  studio: Array.from(
    { length: 21 },
    (_, i) => `${MEDIA}/images/studio/studio-${String(i + 1).padStart(2, "0")}.jpg`
  ),

  experience: [
    `${MEDIA}/images/experience/experience-01.jpg`,
    `${MEDIA}/images/experience/experience-02.jpg`,
    `${MEDIA}/images/experience/experience-03.jpg`,
    `${MEDIA}/images/experience/experience-04.jpg`,
    `${MEDIA}/images/experience/experience-05.jpg`,
    `${MEDIA}/images/experience/experience-06.jpg`,
  ],

  // Trip — la photo d'ouverture de la page
  tripHero: `${MEDIA}/images/trip/hero.jpg`,
  // Trip — les deux photos de la section « L'expérience »
  tripCover: `${MEDIA}/images/trip/cover.jpg`,
  tripAmbiance: `${MEDIA}/images/trip/ambiance.jpg`,

  // L'école — la salle, les visages
  ecole: `${MEDIA}/images/ecole/ecole.jpg`,
  // Le coworking — la photo d'ouverture de la page École
  ecoleCowork: `${MEDIA}/images/ecole/ecole-cowork.jpg`,
};

/* ---------- Vidéos ---------- */
/*
 * ⚠️ LES 3 VSL — c'est ici, et nulle part ailleurs.
 *
 * Remplace chaque ligne par le lien d'intégration de ta vidéo. Trois formats
 * marchent, le site reconnaît lequel tout seul :
 *
 *   Bunny Stream  https://iframe.mediadelivery.net/embed/753216/TON-ID?autoplay=true
 *   YouTube (non répertoriée)
 *                 https://www.youtube.com/embed/TON-ID?rel=0&modestbranding=1
 *   Un fichier    /media/videos/vsl/starther.mp4  (dépose le .mp4 dans public/media/videos/vsl/)
 *
 * Tant que tu laisses les valeurs ci-dessous, ce sont des vidéos d'exemple.
 */
export const VIDEOS = {
  // ✅ Starther — Bunny Stream (son actif, lecture après déverrouillage)
  vslStarther:
    "https://iframe.mediadelivery.net/embed/753216/68c2a865-a99f-4641-96a9-f817ec4f4411?autoplay=true&preload=true&responsive=true",
  // ✅ Scalher — Bunny Stream
  vslScalher:
    "https://iframe.mediadelivery.net/embed/753216/5e8ff112-d798-4a35-9e7e-878aec69779a?autoplay=true&preload=true&responsive=true",
  // ✅ Nexther — Bunny Stream
  vslNexther:
    "https://iframe.mediadelivery.net/embed/753216/f8f22409-167e-42b2-bd90-933d089feb57?autoplay=true&preload=true&responsive=true",
  vslPoster: `${MEDIA}/videos/experience/hero-01.jpg`,
  sophie: `${MEDIA}/videos/sophie/sophie-01.mp4`,
  sophiePoster: `${MEDIA}/videos/sophie/sophie-01.jpg`,
  studio: [
    `${MEDIA}/videos/studio/studio-01.mp4`,
    `${MEDIA}/videos/studio/studio-02.mp4`,
    `${MEDIA}/videos/studio/studio-03.mp4`,
    `${MEDIA}/videos/studio/studio-04.mp4`,
  ],
  studioPosters: [
    `${MEDIA}/videos/studio/studio-01.jpg`,
    `${MEDIA}/videos/studio/studio-02.jpg`,
    `${MEDIA}/videos/studio/studio-03.jpg`,
    `${MEDIA}/videos/studio/studio-04.jpg`,
  ],
  trip: Array.from(
    { length: 11 },
    (_, i) => `${MEDIA}/videos/trip/trip-${String(i + 1).padStart(2, "0")}.mp4`
  ),
  tripPosters: Array.from(
    { length: 11 },
    (_, i) => `${MEDIA}/videos/trip/trip-${String(i + 1).padStart(2, "0")}.jpg`
  ),

  /**
   * Les clips du trip hébergés sur Bunny Stream.
   * `muted=true` coupe le son, `loop=true` les fait tourner en boucle :
   * ils se comportent exactement comme les clips locaux, en silence.
   * Pour en ajouter un : colle son identifiant à la fin de la ligne.
   */
  tripBunny: [
    "afb43fc9-49d0-46cf-bc92-63874de1cafa",
    "66b0362e-804b-4c36-aa32-e82c99d03d68",
  ].map(
    (id) =>
      `https://iframe.mediadelivery.net/embed/753216/${id}?autoplay=true&loop=true&muted=true&preload=false&responsive=true`
  ),
};

/* ============================================================
   ELLES L'ONT FAIT · les vraies clientes.

   Sur la carte : le prénom + UNE phrase courte, qui donne envie.
   Au clic : le panneau s'ouvre avec ce qu'elle construit, et sa
   parole quand elle nous en a laissé une.

   Toutes les vidéos sont muettes et tournent en boucle : ce sont
   les mots écrits qui portent le message, pas le son.
   ============================================================ */
export interface Temoignage {
  id: string;
  prenom: string;
  /** Sur la carte — une phrase, courte */
  phrase: string;
  video: string;
  poster: string;
  /** Dans le panneau — ce qu'elle construit */
  activite: string;
  /** Dans le panneau — ses mots, quand elle nous en a laissé */
  citation?: string;
}

const T = `${MEDIA}/temoignages`;

export const TEMOIGNAGES: Temoignage[] = [
  {
    id: "aziliz",
    prenom: "Aziliz Zara",
    phrase: "Elle entreprend sur tous les fronts, et crée.",
    video: `${T}/aziliz.mp4`,
    poster: `${T}/aziliz.jpg`,
    activite: "Serial entrepreneure et créatrice de contenu.",
    citation:
      "Avec InPowher, tu arrives à voir plus clair. C'est comme si on séparait la mer en deux.",
  },
  {
    id: "priscillia",
    prenom: "Priscillia",
    phrase: "La coiffure comme point de départ, pas comme plafond.",
    video: `${T}/priscillia.mp4`,
    poster: `${T}/priscillia.jpg`,
    activite: "Elle entreprend dans la coiffure.",
    citation: "J'ai de grandes ambitions, et InPowher est là pour m'aider à les réaliser.",
  },
  {
    id: "lina",
    prenom: "Lina",
    phrase: "Vingt ans de beauté, deux salons, Marrakech et Dakar.",
    video: `${T}/lina.mp4`,
    poster: `${T}/lina.jpg`,
    activite:
      "Entrepreneuse depuis vingt ans dans la beauté. Elle jongle entre ses salons de Marrakech et de Dakar.",
    citation: "Sophie, tant que tu es là, je sais que ça va bien se passer.",
  },
  {
    id: "haby",
    prenom: "Haby",
    phrase: "La reine du soin coréen. Elle forme les instituts.",
    video: `${T}/haby.mp4`,
    poster: `${T}/haby.jpg`,
    activite:
      "Plus de cinq certifications en Korean Skin Care. Elle forme les instituts aux protocoles coréens et de médecine esthétique.",
  },
  {
    id: "aissatou",
    prenom: "Aïssatou",
    phrase: "Des cosmétiques nés de matières premières africaines.",
    video: `${T}/aissatou.mp4`,
    poster: `${T}/aissatou.jpg`,
    activite:
      "Elle a développé une marque de cosmétiques bien-être, à partir de matières premières africaines.",
  },
  {
    id: "maryame",
    prenom: "Maryame",
    phrase: "Elle a inventé le produit qui fait sentir bon toute la journée.",
    video: `${T}/maryame.mp4`,
    poster: `${T}/maryame.jpg`,
    activite: "Elle a formulé et créé un produit révolutionnaire.",
  },
  {
    id: "bee",
    prenom: "Bee",
    phrase: "Elle fait commercer trois continents.",
    video: `${T}/bee.mp4`,
    poster: `${T}/bee.jpg`,
    activite: "Agence d'import-export entre l'Asie, l'Europe et l'Afrique.",
  },
  {
    id: "nathalie",
    prenom: "Nathalie",
    phrase: "Elle coache ceux qui dirigent.",
    video: `${T}/nathalie.mp4`,
    poster: `${T}/nathalie.jpg`,
    activite:
      "Executive coach. Elle accompagne les hauts dirigeants dans leur développement.",
  },
  {
    id: "yasmine",
    prenom: "Yasmine",
    phrase: "Elle pratique le Headspa, et elle l'enseigne.",
    video: `${T}/yasmine.mp4`,
    poster: `${T}/yasmine.jpg`,
    activite: "Praticienne et formatrice en Headspa.",
  },
  {
    id: "safia",
    prenom: "Safia",
    phrase: "Professeure des écoles et autrice. Elle a trouvé sa zone de génie.",
    video: `${T}/safia.mp4`,
    poster: `${T}/safia.jpg`,
    activite: "Professeure des écoles et autrice. Elle exploite sa zone de génie au quotidien.",
  },
  {
    id: "faynara",
    prenom: "Faynara",
    phrase: "Mode et beauté. Elle tente tout ce qui lui passe par la tête.",
    video: `${T}/faynara.mp4`,
    poster: `${T}/faynara.jpg`,
    activite:
      "Entrepreneure dans la mode et la beauté. Elle inspire par ses idées, et sa force, c'est de toujours les essayer.",
  },
  {
    id: "chayina",
    prenom: "Chayina",
    phrase: "La beauté, et les Comores qu'elle fait voyager.",
    video: `${T}/chayina.mp4`,
    poster: `${T}/chayina.jpg`,
    activite:
      "Elle évolue dans la beauté. Avec InPowher, elle a lancé une agence de voyage qui met en valeur ses origines comoriennes.",
  },
  {
    id: "annie",
    prenom: "Annie",
    phrase: "Elle forme aux premiers secours pour enfants. Et elle en vit.",
    video: `${T}/annie.mp4`,
    poster: `${T}/annie.jpg`,
    activite: "Formatrice secouriste pour enfants. Une énergie débordante, mise au service de sa passion.",
  },
  {
    id: "evingel",
    prenom: "Evingel",
    phrase: "Le couteau suisse de l'entrepreneuriat.",
    video: `${T}/evingel.mp4`,
    poster: `${T}/evingel.jpg`,
    activite:
      "Sa force : mettre ses convictions et ses valeurs au service de chacun de ses projets.",
  },
  {
    id: "dede",
    prenom: "Dédé",
    phrase: "Elle fait de la street food une vraie affaire.",
    video: `${T}/dede.mp4`,
    poster: `${T}/dede.jpg`,
    activite: "Elle développe son activité dans la street food.",
  },
  {
    id: "priscilla",
    prenom: "Priscilla",
    phrase: "Coach sportive. Elle a rempli son planning.",
    video: `${T}/priscilla.mp4`,
    poster: `${T}/priscilla.jpg`,
    activite: "Coach de sport.",
    // La citation a été retirée : elle était inventée. On ne publie pas une
    // phrase entre guillemets sous le nom d'une vraie personne. Dès que
    // Priscilla te donne ses mots, remets-les ici — le champ est optionnel,
    // sa vidéo et son descriptif s'affichent très bien sans.
  },
  {
    id: "marianne",
    prenom: "Marianne",
    phrase: "Étudiante le jour, e-commerce le soir.",
    video: `${T}/marianne.mp4`,
    poster: `${T}/marianne.jpg`,
    activite: "Étudiante, elle se lance dans l'e-commerce en parallèle de ses études.",
  },
];

/* ============================================================
   L'EXPÉRIENCE INPOWHER · la vie à l'intérieur.
   Des clips muets, courts, sans légende : on montre, on n'explique pas.
   ============================================================ */
export const EXPERIENCE = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { video: `${MEDIA}/experience/exp-${n}.mp4`, poster: `${MEDIA}/experience/exp-${n}.jpg` };
});

/* ============================================================
   LES TROIS PARCOURS · Starther · Scalher · Nexther
   ============================================================ */
export interface Parcours {
  id: string;
  numero: string;
  /** Le titre principal : la phrase que la femme se dit à elle-même */
  titre: string;
  /** Le nom de marque du parcours */
  marque: string;
  /** Le repère chiffré, juste après la flèche */
  repere: string;
  /** La durée du parcours, ex. « 4 mois » */
  duree?: string;
  /** Le texte de la carte sur l'accueil */
  resume: string;
  /** Le libellé du bouton de redirection */
  cta: string;
  dye: string;
  dyeClair: string;
  photo: string;

  /* --- Page parcours : le tunnel --- */
  heroAccroche: string;
  heroTexte: string;
  reconnais: string[]; // "tu te reconnais si…"
  vsl: string;
  vslTitre: string;
  vslTexte: string;
  etapes: { titre: string; texte: string }[];
  /** Ce que la cliente reçoit concrètement — affiché avant le formulaire */
  inclus?: string[];
  ressource: { titre: string; intro: string; benefices: string[] };
  citation: { texte: string; auteur: string };
}

export const PARCOURS: Parcours[] = [
  {
    id: "starther",
    numero: "01",
    titre: "Je me lance",
    marque: "Start Her",
    repere: "0 à 200 K€ de CA",
    duree: "4 mois",
    resume:
      "Tu te lances. Il te manque les premiers clients, et les méthodes pour te développer.",
    cta: "Parcours Starther",
    dye: "#111111",
    dyeClair: "#565656",
    photo: PHOTOS.parcoursStarther,

    heroAccroche: "Tu as l'idée. Il te manque *les premiers clients.*",
    heroTexte:
      "On ne va pas te faire choisir une police de logo pendant six mois. On va te mettre en face de vraies personnes, avec une offre claire et un prix assumé, jusqu'à ta première vente encaissée.",
    reconnais: [
      "Tu as une idée, ou une activité qui démarre à peine",
      "Tu fais entre 0 et 200 K€ de chiffre d'affaires",
      "Tu ne sais pas où trouver tes clients, ni quoi leur dire",
      "Tu as peur de « déranger » quand tu proposes ton offre",
    ],
    vsl: VIDEOS.vslStarther,
    vslTitre: "Comment trouver tes 10 premiers clients",
    vslTexte:
      "La formation offerte : la méthode complète, expliquée en vidéo. Regarde-la avant de nous parler : tu comprendras déjà comment on travaille.",
    etapes: [
      {
        titre: "Clarifier ton offre",
        texte:
          "Une phrase, un prix, une personne. Si tu ne peux pas la dire en une phrase, personne ne peut l'acheter.",
      },
      {
        titre: "Choisir UN canal, pas cinq",
        texte:
          "Un seul endroit où aller chercher des clients : celui où les tiens sont déjà, pas celui où tout le monde fait du bruit.",
      },
      {
        titre: "Aller chercher 10 conversations",
        texte:
          "Pas 10 000 abonnés. Dix vraies conversations avec des personnes qui ont vraiment le problème que tu résous.",
      },
      {
        titre: "Faire payer",
        texte:
          "Un moyen d'encaisser simple, un prix assumé, une première vente. C'est ça, se lancer.",
      },
    ],
    inclus: [
      "L'accès au parcours Starther, en ligne",
      "La communauté en ligne pendant un an",
      "La permanence business, une fois par semaine",
      "Ton pass pour l'événement annuel InPowher",
      "L'accès à 3 workshops business par mois, en physique à Paris",
    ],
    ressource: {
      titre: "Le Kit des 30 premiers jours",
      intro: "Le plan jour par jour pour passer de l'idée aux premiers clients en un mois.",
      benefices: [
        "La grille d'offre et de prix : une phrase, un prix, une personne",
        "Le script de prise de contact qui ne fait pas « vendeuse »",
        "Le choix de ton canal en 6 questions",
        "Le calendrier jour par jour, du jour 1 au jour 30",
      ],
    },
    citation: {
      texte:
        "J'attendais d'être prête. InPowher m'a fait vendre avant de me sentir prête, et c'est ça qui m'a rendue prête.",
      auteur: "Membre du parcours Starther",
    },
  },
  {
    id: "scalher",
    numero: "02",
    titre: "Je suis en croissance",
    marque: "Scale Her",
    repere: "+ 200 K€ de CA",
    duree: "6 mois",
    resume:
      "Ça tourne. Mais tout repose encore sur toi, et ton acquisition n'est pas un système.",
    cta: "Parcours Scalher",
    dye: "#2e2e2e",
    dyeClair: "#6a6a6a",
    photo: PHOTOS.parcoursScalher,

    heroAccroche: "Ça tourne. Mais tu es encore *le goulot d'étranglement.*",
    heroTexte:
      "Tes clients arrivent parce que tu pousses. On va transformer ça en système : mesuré, délégué, et qui continue de tourner quand tu n'es pas là.",
    reconnais: [
      "Tu dépasses les 200 K€ de chiffre d'affaires",
      "Si tu arrêtes de pousser deux semaines, les ventes chutent",
      "Tu ne sais pas dire précisément d'où vient chaque client",
      "Tu fais encore toi-même des tâches qui se répètent chaque semaine",
    ],
    vsl: VIDEOS.vslScalher,
    vslTitre: "Passer d'une acquisition artisanale à un système",
    vslTexte:
      "La formation offerte : comment on mesure, on industrialise et on délègue une acquisition client. En vidéo, avec des exemples réels.",
    etapes: [
      {
        titre: "Mesurer d'où viennent vraiment tes clients",
        texte: "Pas là où tu crois qu'ils viennent. Là où les chiffres disent qu'ils viennent.",
      },
      {
        titre: "Industrialiser le canal qui marche",
        texte: "On double la mise sur ce qui produit, on coupe le reste. Sans état d'âme.",
      },
      {
        titre: "Déléguer l'exécution, garder la décision",
        texte:
          "Ton acquisition ne doit plus dépendre de ta présence. Tu gardes la stratégie, tu lâches les tâches.",
      },
      {
        titre: "Mettre l'IA là où ça se répète",
        texte:
          "Pas partout. Exactement là où le travail se répète : qualification, suivi, relances.",
      },
    ],
    inclus: [
      "L'accès au parcours Scalher, en ligne",
      "4 sessions d'accompagnement sur mesure avec un mentor InPowher",
      "Le renforcement outils IA",
      "La communauté en ligne pendant un an",
      "La permanence business, une fois par semaine",
      "L'accès à 3 workshops business par mois, en physique à Paris",
      "Ton pass pour l'événement annuel InPowher",
    ],
    ressource: {
      titre: "L'Audit Acquisition · 12 points",
      intro:
        "Le diagnostic complet pour savoir exactement où ton acquisition fuit, et comment la mettre en système.",
      benefices: [
        "Les 12 questions qui révèlent où tu perds des clients",
        "Le tableau de bord des canaux : ce qui produit, ce qui coûte",
        "La carte des tâches à automatiser, et celles à garder humaines",
        "Le modèle de délégation, sans perdre le contrôle de tes données",
      ],
    },
    citation: {
      texte:
        "Je pensais avoir un problème de visibilité. J'avais un problème de système. Trois mois plus tard, mon acquisition tourne sans moi.",
      auteur: "Membre du parcours Scalher",
    },
  },
  {
    id: "nexther",
    numero: "03",
    titre: "Je crée à côté de mon job",
    marque: "Next Her",
    repere: "Salariée · 6 h par semaine",
    duree: "Sur mesure",
    resume:
      "Tu as un salaire et peu de temps. On rend ces heures-là rentables, sans mettre ta sécurité en jeu.",
    cta: "Parcours Nexther",
    dye: "#4a4a4a",
    dyeClair: "#8a8a8a",
    photo: PHOTOS.parcoursNexther,

    heroAccroche: "Tu as 6 heures par semaine. On va les rendre *rentables.*",
    heroTexte:
      "Pas besoin de démissionner pour savoir si ton idée tient. On la teste sur de vraies clientes, pendant que ton salaire te protège.",
    reconnais: [
      "Tu es salariée et tu construis ton projet sur tes soirs et tes week-ends",
      "Tu as entre 4 et 10 heures par semaine, pas plus",
      "Tu ne veux pas démissionner sur un coup de tête",
      "Tu as besoin de savoir, avec des chiffres, si ça peut marcher",
    ],
    vsl: VIDEOS.vslNexther,
    vslTitre: "Tester ton idée sans quitter ton poste",
    vslTexte:
      "La formation offerte : le protocole exact pour valider une idée sur de vraies clientes, en gardant ton emploi. En vidéo.",
    etapes: [
      {
        titre: "Choisir une offre qui tient en 6 h",
        texte:
          "Certaines offres demandent 40 h par semaine. D'autres tiennent en 6. On choisit la deuxième catégorie.",
      },
      {
        titre: "Tester sur 20 personnes avant de démissionner",
        texte:
          "Vingt vraies personnes, un vrai prix, de vrais retours. C'est ton assurance avant le saut.",
      },
      {
        titre: "Encaisser proprement",
        texte: "Statut, paiement, facturation : le minimum légal et propre, sans usine à gaz.",
      },
      {
        titre: "Décider à 3 mois sur des chiffres",
        texte:
          "Pas sur un coup de tête. Une grille de décision claire : rester, pivoter, ou sauter.",
      },
    ],
    inclus: [
      "Un package construit sur mesure, défini avec toi pendant le bilan business",
      "La communauté en ligne pendant un an",
      "La permanence business, une fois par semaine",
      "Ton pass pour l'événement annuel InPowher",
    ],
    ressource: {
      titre: "Le Plan 6 h / semaine",
      intro:
        "Le système complet pour construire une activité rentable sur tes soirs et tes week-ends.",
      benefices: [
        "Le calendrier type d'une semaine à 6 h rentables",
        "10 offres testables en gardant ton poste",
        "Le protocole de test sur 20 personnes",
        "La grille de décision à 3 mois : rester, pivoter ou sauter",
      ],
    },
    citation: {
      texte:
        "Je croyais qu'il me fallait du temps. Il me fallait un plan. Mes premières clientes sont arrivées avant ma démission.",
      auteur: "Membre du parcours Nexther",
    },
  },
];

/* ============================================================
   BILAN BUSINESS · les vraies questions d'orientation
   Chaque réponse pointe vers un parcours. À la fin : le parcours
   recommandé + la prise de rendez-vous.
   ============================================================ */
export interface BilanQuestion {
  id: string;
  question: string;
  aide?: string;
  reponses: { label: string; vers: string | null }[];
}

export const BILAN_QUESTIONS: BilanQuestion[] = [
  {
    id: "ca",
    question: "Où en es-tu de ton chiffre d'affaires aujourd'hui ?",
    aide: "Réponds sur les 12 derniers mois, même approximativement.",
    reponses: [
      { label: "Je n'ai pas encore vendu", vers: "starther" },
      { label: "Entre 0 et 200 K€", vers: "starther" },
      { label: "Plus de 200 K€", vers: "scalher" },
      { label: "Je suis salariée, c'est un projet à côté", vers: "nexther" },
    ],
  },
  {
    id: "origine",
    question: "Aujourd'hui, d'où viennent tes clients ?",
    aide: "C'est la question qui définit ton acquisition : le chemin par lequel un client arrive jusqu'à toi.",
    reponses: [
      { label: "Je n'ai pas encore de clients", vers: "starther" },
      { label: "Du bouche-à-oreille, je ne contrôle rien", vers: "starther" },
      { label: "D'un canal que je maîtrise à peu près", vers: "scalher" },
      { label: "De plusieurs canaux, et je mesure lesquels", vers: "scalher" },
    ],
  },
  {
    id: "temps",
    question: "Combien d'heures par semaine tu peux vraiment y consacrer ?",
    aide: "Des heures réelles, pas celles que tu aimerais avoir.",
    reponses: [
      { label: "Moins de 6 h", vers: "nexther" },
      { label: "Entre 6 et 15 h", vers: "nexther" },
      { label: "Entre 15 et 35 h", vers: "starther" },
      { label: "C'est mon activité à temps plein", vers: "scalher" },
    ],
  },
  {
    id: "blocage",
    question: "Qu'est-ce qui te bloque le plus en ce moment ?",
    reponses: [
      { label: "Je ne sais pas quoi vendre, ni à qui", vers: "starther" },
      { label: "Je n'ose pas vendre, ni annoncer mon prix", vers: "starther" },
      { label: "J'ai de la visibilité mais pas de clients", vers: "scalher" },
      { label: "Tout repose sur moi, je n'arrive plus à suivre", vers: "scalher" },
    ],
  },
  {
    id: "objectif",
    question: "Dans 6 mois, tu veux en être où ?",
    reponses: [
      { label: "Avoir mes 10 premiers clients payants", vers: "starther" },
      { label: "Doubler mon chiffre d'affaires", vers: "scalher" },
      { label: "Que mon acquisition tourne sans moi", vers: "scalher" },
      { label: "Avoir assez de revenus pour quitter mon job", vers: "nexther" },
    ],
  },
];

/* ---------- Chiffres ---------- */
export const CHIFFRES = [
  { chiffre: "2020", label: "Année de création" },
  { chiffre: "+1000", label: "Projets propulsés" },
  { chiffre: "16", label: "Pays francophones" },
  { chiffre: "99%", label: "De clientes satisfaites" },
];

/* ---------- FAQ ---------- */
export const FAQ = [
  {
    q: "C'est quoi « l'acquisition client », concrètement ?",
    a: "C'est simplement le chemin par lequel un client arrive jusqu'à toi et te paie. Où il te découvre, ce qui lui donne envie, ce qui le décide. Quand ce chemin est clair et répétable, tu as des clients chaque mois. Quand il ne l'est pas, tu dépends de la chance. Tout ce qu'on t'apprend chez InPowher sert à construire ce chemin.",
  },
  {
    q: "InPowher, c'est pour qui ?",
    a: "Pour les femmes qui entreprennent, ou qui veulent se lancer. Que tu en sois à l'idée, à tes premiers clients ou à la croissance, il y a un parcours calibré pour l'endroit où tu es aujourd'hui : Starther, Scalher ou Nexther.",
  },
  {
    q: "Comment vous m'aidez concrètement à trouver des clients ?",
    a: "Par un système, pas par de la motivation. Une offre clarifiée, un canal choisi, des actions quotidiennes mesurables, et un accompagnement qui te fait passer à l'acte. Chaque parcours commence par une formation offerte : tu vois la méthode avant de t'engager.",
  },
  {
    q: "Je ne suis pas en France, je peux rejoindre ?",
    a: "Oui. La communauté compte des membres dans 16 pays, entre la France et l'Afrique de l'Ouest. Les formations sont accessibles en ligne, et l'école a deux ancrages physiques : Paris et Dakar.",
  },
  {
    q: "C'est quoi le Bilan Business ?",
    a: "Un rendez-vous individuel gratuit pour faire le point sur ton acquisition : d'où viennent tes clients, où ça bloque, et quelles sont tes 3 priorités. Tu repars avec un plan, que tu décides de continuer avec nous ou non.",
  },
  {
    q: "Quelle différence entre l'école, le studio et les parcours ?",
    a: "Les parcours t'apprennent à trouver des clients toi-même. L'école forme aux métiers du marketing, de la vente et de l'e-commerce. Le studio, lui, produit ta visibilité à ta place : shooting, contenus, image de marque.",
  },
  {
    q: "Combien de temps avant d'avoir des résultats ?",
    a: "Ça dépend de ton point de départ, pas de nos promesses. Ce qu'on garantit : une méthode, un rythme, et des actions mesurables dès la première semaine.",
  },
];

/* ---------- École ---------- */
export const ECOLE = {
  /** L'idée, en une phrase — ce n'est pas qu'une école. */
  accroche: "Plus qu'une école, un espace pour concrétiser tes idées.",
  sousTitre: "Et grandir sans renier ce en quoi tu crois.",
  /** Les ✓ : des lieux et des moyens, pas des adresses. */
  points: [
    "5 salles de formation",
    "1 Lab IA à Paris 2ᵉ",
    "Un espace de coworking",
    "Des salles à Dakar",
    "Des workshops acquisition clients et des ateliers autour de l'entrepreneuriat",
    "Les lives Questions / Actions",
    "Les Sophie's Strategy",
    "Plusieurs blocs de compétences, à suivre seuls ou à cumuler",
  ],
  blocs: ["Marketing & IA", "Vente", "E-commerce", "Entreprendre · Starther & Scalher"],
};

/* ---------- Les 4 formations de l'école ---------- */
/**
 * Les trois niveaux de l'école.
 * Ils ne classent pas par difficulté mais par PROBLÈME : une femme sait
 * répondre à « qu'est-ce qui me bloque ? », pas à « suis-je débutante ? ».
 */
export type Niveau = "Base" | "Grow" | "Build";

export const NIVEAUX: { cle: Niveau; titre: string; phrase: string }[] = [
  {
    cle: "Base",
    titre: "Maîtriser les bases",
    phrase:
      "Savoir d'où tu pars, poser ta marque, apprendre à vendre et à prendre ta place.",
  },
  {
    cle: "Grow",
    titre: "Chercher la rentabilité et la croissance",
    phrase: "Faire venir des clientes, vendre plus, et gagner de l'argent en le faisant.",
  },
  {
    cle: "Build",
    titre: "Systémiser",
    phrase: "Faire en sorte que ton entreprise tourne sans toi.",
  },
];

/**
 * L'ancre d'une formation, calculée depuis son titre.
 * La page École et la page Outils utilisent la même fonction : si tu renommes
 * une formation, tous les liens suivent tout seuls.
 */
export function ancreFormation(titre: string) {
  return (
    "f-" +
    titre
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48)
  );
}

export interface Formation {
  titre: string;
  /** La précision sous le titre, ex. « Marketing de soi & marketing produit » */
  sousTitre?: string;
  /** Base, Grow ou Build. */
  niveau: Niveau;
  promesse: string;
  /** Ce que tu sais FAIRE à la fin — jamais « comprendre ». */
  aLaFin: string[];
  /** Ce qu'il faut avoir avant d'entrer. */
  prerequis: string;
  formats: string;
  /* Pas de durée : on ne l'affiche jamais sur le site. */
}

export const FORMATIONS: Formation[] = [
  {
    titre: "Lancer et développer une marque rentable de A à Z",
    sousTitre: "Du concept au marché",
    niveau: "Base",
    promesse:
      "Tu sors avec une marque qui existe vraiment : une direction artistique, des fournisseurs identifiés, un produit testé et un plan d'action daté.",
    aLaFin: [
      "Poser ta direction artistique et la tenir sur tous tes supports",
      "Identifier, contacter et négocier avec tes fournisseurs",
      "Tester ton produit et ton marché avant de produire en volume",
      "Dérouler ton plan de lancement sur 90 jours, semaine par semaine",
    ],
    prerequis: "Une intention de marque, même floue. Aucun produit existant requis.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Business Marketing",
    sousTitre: "Marketing de soi & marketing produit",
    niveau: "Grow",
    promesse:
      "Deux leviers : devenir celle qu'on vient chercher, et faire en sorte que ton produit se vende sans toi.",
    aLaFin: [
      "Poser ton positionnement et ton récit, et t'y tenir",
      "Construire une identité de marque cohérente partout",
      "Écrire les pages et les contenus qui déclenchent l'achat",
      "Choisir tes canaux et les travailler jusqu'à ce qu'ils produisent",
      "Lancer et piloter tes campagnes publicitaires sans brûler ton budget",
    ],
    prerequis: "Avoir une offre ou un produit, même au tout début.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Apprendre à vendre",
    sousTitre: "The Selling System",
    niveau: "Base",
    promesse: "Un système de vente que tu appliques, pas un talent qu'on aurait ou pas.",
    aLaFin: [
      "Dérouler un entretien de la découverte au closing",
      "Annoncer ton prix sans le baisser ni te justifier",
      "Traiter les objections avant qu'elles n'arrivent",
      "Tenir une prospection qui ne dépend pas de ta mémoire ni de ton humeur",
    ],
    prerequis: "Une intention de vendre un produit ou un service. Rien de plus.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "E-commerce & AI Commerce",
    sousTitre: "Une boutique pilotée par l'IA",
    niveau: "Grow",
    promesse:
      "Ta boutique tourne, et l'IA fait le travail répétitif : fiches produits, visuels, relances, service client.",
    aLaFin: [
      "Lancer ta boutique et encaisser proprement",
      "Sourcer et sécuriser des fournisseurs fiables",
      "Générer tes fiches produits et tes visuels à la chaîne",
      "Lire tes chiffres de marge et décider quoi pousser, quoi arrêter",
    ],
    prerequis: "Une idée de produit formulée. Aucune boutique existante requise.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "AI & Automatisation for Business",
    sousTitre: "L'IA comme équipe, pas comme sujet",
    niveau: "Build",
    promesse:
      "Ton business tourne pendant que tu dors, sans que tu deviennes développeuse.",
    aLaFin: [
      "Monter tes automatisations : relances, reporting, publication",
      "Brancher tes outils entre eux sans écrire une ligne de code",
      "Comprendre les modèles de langage et les mettre au service de ton business",
      "Décider ce que tu automatises, et ce que tu gardes humain",
    ],
    prerequis: "Savoir utiliser un ordinateur au quotidien. Aucune compétence technique requise.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Trouver sa zone de génie professionnelle",
    sousTitre: "L'alignement, le socle de tout le reste",
    niveau: "Base",
    promesse:
      "Savoir exactement ce qui est fait pour toi. Pas ce qui marche chez les autres : ce que toi tu fais mieux, sans effort, et sur quoi tu peux construire sans t'épuiser.",
    aLaFin: [
      "Mener un audit complet de tes compétences : acquises, transférables, sous-exploitées",
      "Nommer ta zone de génie, avec des preuves et pas une intuition",
      "Construire une offre alignée qui part de là, au prix juste",
      "Reconnaître ce qui te sort de ton alignement, et savoir dire non",
    ],
    prerequis: "Aucun. C'est souvent par là qu'il faut commencer.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Bilan de compétences entrepreneuriales",
    sousTitre: "Le point de départ",
    niveau: "Base",
    promesse:
      "Un état des lieux honnête de ce que tu sais déjà faire, de ce qui te manque, et de l'ordre dans lequel le combler.",
    aLaFin: [
      "Situer ton niveau réel sur chaque compétence clé de l'entrepreneuriat",
      "Identifier les trois manques qui te coûtent le plus aujourd'hui",
      "Repérer les compétences de ton passé que tu n'exploites pas encore",
      "Repartir avec ton plan de montée en compétences, dans l'ordre",
    ],
    prerequis: "Aucun. Pour celles qui démarrent comme pour celles qui plafonnent.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Image de marque & Réseaux sociaux",
    sousTitre: "Gestion professionnelle",
    niveau: "Grow",
    promesse:
      "Tes réseaux deviennent un canal d'acquisition qui tourne, pas une corvée du dimanche soir.",
    aLaFin: [
      "Tenir une ligne éditoriale reconnaissable en trois secondes",
      "Produire un mois de contenu en une séance de travail",
      "Transformer tes abonnées en conversations, puis en clientes",
      "Lire tes statistiques et corriger ce qui ne produit pas",
    ],
    prerequis: "Un compte professionnel actif sur au moins un réseau.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "PELA · Prise de parole, Éloquence, Leadership & Assertivité",
    sousTitre: "La posture qui fait signer",
    niveau: "Base",
    promesse:
      "Tu prends la parole sans t'excuser d'être là. En pitch, en négociation, devant une salle ou une caméra : on t'écoute, et on te suit.",
    aLaFin: [
      "Pitcher ton projet en deux minutes, et donner envie d'en savoir plus",
      "Tenir une salle, un live ou une caméra sans perdre le fil",
      "Négocier ton prix, tes délais et tes conditions sans céder par malaise",
      "Dire non, recadrer et poser tes limites sans casser la relation",
      "Prendre ta place dans une pièce où tu es la seule femme, ou la plus jeune",
    ],
    prerequis: "Aucun. Le trac n'est pas un obstacle, c'est la matière de travail.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Devenir business coach",
    sousTitre: "Transmettre, et en vivre",
    niveau: "Build",
    promesse:
      "Ton expérience devient une offre d'accompagnement structurée, vendable et rentable.",
    aLaFin: [
      "Construire ton cadre d'accompagnement et tes outils de suivi",
      "Fixer tes tarifs et tenir tes limites avec tes clientes",
      "Mener une séance qui produit une décision, pas une discussion",
      "Remplir ton agenda sans y passer tes journées",
    ],
    prerequis: "Une expertise démontrée par des résultats : les tiens ou ceux de tes clientes.",
    formats: "Présentiel Paris ou en ligne",
  },
  {
    titre: "Lancer un projet Tech",
    sousTitre: "De l'idée au produit en ligne",
    niveau: "Base",
    promesse:
      "Tu mets ton produit en ligne et tu le fais tester par de vrais utilisateurs, sans équipe technique.",
    aLaFin: [
      "Cadrer ton produit et trancher ce qui part dans la première version",
      "Construire et mettre en ligne ton prototype",
      "Le faire tester, recueillir les retours et itérer",
      "Choisir ton modèle économique et poser ton prix",
    ],
    prerequis: "Un problème identifié et des personnes à qui le poser. Aucun code requis.",
    formats: "Présentiel Paris ou en ligne",
  },
];

/* ---------- Comment on enseigne ---------- */
export const PEDAGOGIE = [
  {
    titre: "On part de ce que tu dois savoir faire",
    texte:
      "Chaque module est construit à l'envers : on définit d'abord le résultat que tu dois obtenir, et le contenu vient après. Pas de cours qui remplit un programme sans rien changer à ton activité.",
  },
  {
    titre: "Tu décides, tu ne regardes pas",
    texte:
      "On travaille sur des situations réelles : les tiennes et celles d'autres entrepreneures. Tu tranches, tu argumentes, tu te confrontes à l'avis du groupe. C'est comme ça qu'on apprend à décider seule, après.",
  },
  {
    titre: "Chaque séance produit quelque chose",
    texte:
      "Tu ne repars jamais avec seulement des notes. Un tunnel écrit, une page de vente, une grille tarifaire, une boutique en ligne : un livrable par module, utilisable le lendemain.",
  },
  {
    titre: "Tu arrives avec ton expérience",
    texte:
      "Tu n'es pas une étudiante. Tu as déjà vécu, travaillé, essuyé des échecs, et ça compte. Les intervenantes partent de là, jamais d'une page blanche ni du haut d'une estrade.",
  },
  {
    titre: "On valide sur la maîtrise, pas sur la présence",
    texte:
      "Tu avances quand une compétence est acquise et démontrée, pas quand les heures sont passées. C'est plus exigeant, et c'est ce qui rend ton certificat crédible.",
  },
  {
    titre: "Celles qui enseignent l'ont fait",
    texte:
      "Chaque intervenante a construit ce qu'elle enseigne, pas lu dessus. On choisit sur le résultat obtenu et sur la capacité à faire pratiquer, pas sur un titre.",
  },
];


/* ============================================================
   INPOWHER STUDIO · un studio de création. L'IA est un outil,
   pas le sujet. On parle direction artistique d'abord.
   ============================================================ */

/* --- Avant / après produit ---
   Une seule comparaison, déclinée en photo ET en vidéo :
   le produit seul, brut  →  le même produit shooté.

   ▸ POUR L'ACTIVER : dépose tes 4 fichiers dans
     public/media/studio-avant-apres/ sous ces noms exacts,
     puis passe `actif` à true.
       avant.jpg   le produit seul, photographié brut
       apres.jpg   le même produit shooté
       avant.mp4   le produit seul, en vidéo
       apres.mp4   le même produit shooté, en vidéo
   Tant que `actif` est false, la section affiche un cadre propre
   avec la mention « bientôt ». Rien ne casse.                        */
/* ---------- Cas d'usage : ce que le studio produit, en 4 démos ---------- */
export interface CasStudio {
  id: string;
  badge: string;
  titre: string;
  texte: string;
  video: string;
  poster: string;
}

const CAS = `${MEDIA}/studio-cas`;

export const STUDIO_CAS: CasStudio[] = [
  {
    id: "cas-01",
    badge: "Produit → campagne",
    titre: "Trois photos produit deviennent une campagne",
    texte:
      "Tu envoies tes visuels bruts. Tu récupères une campagne complète : mannequins, mises en situation, déclinaisons.",
    video: `${CAS}/cas-01.mp4`,
    poster: `${CAS}/cas-01.jpg`,
  },
  {
    id: "cas-02",
    badge: "UGC · photo",
    titre: "Ton produit porté, mis en valeur",
    texte:
      "Une pièce sur fond blanc, un visage. Le produit se retrouve porté, stylisé, prêt pour la fiche et pour le feed.",
    video: `${CAS}/cas-02.mp4`,
    poster: `${CAS}/cas-02.jpg`,
  },
  {
    id: "cas-03",
    badge: "UGC · vidéo",
    titre: "Une photo devient une vidéo verticale",
    texte:
      "Le format qui performe sur les réseaux, à partir d'une simple image. Pas de tournage, pas de créatrice à briefer.",
    video: `${CAS}/cas-03.mp4`,
    poster: `${CAS}/cas-03.jpg`,
  },
  {
    id: "cas-04",
    badge: "Produit → campagne vidéo",
    titre: "Ton produit prend vie",
    texte:
      "Mouvement, matière, lumière. Le visuel statique devient une vidéo publicitaire, aux formats des plateformes.",
    video: `${CAS}/cas-04.mp4`,
    poster: `${CAS}/cas-04.jpg`,
  },
];

/* ---------- La vidéo mise en avant dans la galerie ---------- */
export const STUDIO_GALERIE_BUNNY =
  "https://iframe.mediadelivery.net/embed/753216/69158181-2c0f-443b-afc6-5171d629ac22?autoplay=true&loop=true&muted=true&preload=false&responsive=true";

/* ---------- Le portfolio : un secteur par réalisation ----------
   Renomme librement : c'est le secteur qui parle à la visiteuse,
   pas un numéro de campagne. L'ordre suit celui des vignettes. */
export const STUDIO_SECTEURS = [
  "Cosmétique",
  "Soin & beauté",
  "Restauration",
  "Boissons & spiritueux",
  "Esthétique",
  "Cabinet d'architecture",
  "Agence de recrutement",
  "Coaching & services",
  "Bien-être",
  "Mode & accessoires",
  "Maternité",
  "Sport & nutrition",
];

/* ---------- La vidéo du studio (Bunny Stream) ---------- */
export const STUDIO_BUNNY =
  "https://iframe.mediadelivery.net/embed/753216/a65ad7f0-0f18-43a1-9dcc-75b3d07d3a32?autoplay=true&loop=true&muted=true&preload=false&responsive=true";

/* ---------- L'offre : quatre étapes, dans l'ordre ---------- */
export interface EtapeOffre {
  n: string;
  titre: string;
  texte: string;
}

export const STUDIO_OFFRE: EtapeOffre[] = [
  {
    n: "01",
    titre: "On valide ton tunnel de vente",
    texte:
      "Avant de produire la moindre image, on vérifie que le chemin existe : ton offre, ton prix, ta page, ton parcours d'achat. Produire du contenu pour un tunnel qui fuit, c'est payer pour perdre des clientes.",
  },
  {
    n: "02",
    titre: "On crée ton contenu, IA ou IRL",
    texte:
      "Shooting réel quand la matière l'exige, génération quand la déclinaison suffit. On choisit selon ton produit et ton budget, jamais selon la mode.",
  },
  {
    n: "03",
    titre: "On choisit tes réseaux",
    texte:
      "Instagram, TikTok, Pinterest, LinkedIn : on garde ceux où tes clientes achètent vraiment, et on laisse tomber les autres. Être partout coûte cher et ne rapporte rien.",
  },
  {
    n: "04",
    titre: "On valide ton calendrier, et on poste",
    texte:
      "Tu valides ton mois en un clic. Ensuite, on publie tous les jours, à ta place. Tu n'ouvres plus l'application que pour répondre à tes clientes.",
  },
];

/* ---------- Scaler : le volume publicitaire ---------- */
export const STUDIO_SCALER = {
  label: "Scaler",
  hook: "Pendant que tu dors, ta marque teste cinquante publicités.",
  headline: "Un produit devient cinquante variantes en une après-midi. ",
  headlineFin: "tu ne devines plus ce qui marche, tu le mesures.",
  liste: [
    "Des dizaines de variantes publicitaires produites en un seul lot",
    "Ta charte tenue sur chaque format : couleurs, typo, logo",
    "Du brief au visuel fini, tout le processus est couvert",
    "Pensé pour celles qui ont besoin de volume, pas de temps",
  ],
};

export const STUDIO_PILIERS = [
  {
    n: "01",
    t: "Une direction artistique tenue",
    d: "Une seule identité visuelle, appliquée partout. Tes photos, tes couleurs, ton univers, déclinés sans jamais partir dans tous les sens.",
  },
  {
    n: "02",
    t: "De la vitesse",
    d: "Une campagne complète en quelques jours, au lieu de plusieurs semaines d'attente chez un prestataire.",
  },
  {
    n: "03",
    t: "Le coût d'un shooting, divisé",
    d: "On shoote ce qui doit l'être. Le reste, on le décline avec les bons outils. Tu paies le résultat, pas la logistique.",
  },
];

export const STUDIO_MODULES = [
  {
    n: "01",
    t: "Shooting produit & service",
    d: "Des visuels studio cohérents de tes produits ou de ton activité (coaching, formation, événementiel) pensés pour vendre, pas juste pour décorer.",
  },
  {
    n: "02",
    t: "Direction artistique de marque",
    d: "Couleurs, typographies, cadrages, ton. Le cadre qui fait qu'on reconnaît ta marque avant de lire ton nom.",
  },
  {
    n: "03",
    t: "Déclinaisons & mises en situation",
    d: "Ta marque dans différents contextes : saisonnier, marché africain ou français, campagne spécifique. Sans refaire un shooting à chaque fois.",
  },
  {
    n: "04",
    t: "Vidéos courtes & reels",
    d: "Des formats verticaux pour les réseaux et la publicité, montés selon une structure de vente, pas juste un joli montage.",
  },
  {
    n: "05",
    t: "Variantes de test",
    d: "Plusieurs angles générés avant d'investir dans une grosse production. On teste d'abord, on produit ensuite.",
  },
  {
    n: "06",
    t: "Campagnes publicitaires",
    d: "Les visuels et les vidéos prêts à être poussés en publicité, aux bons formats, avec les bons messages.",
  },
];

export const STUDIO_CHEMINS = [
  {
    badge: "Done-For-You",
    t: "Tu délègues",
    d: "Pour celles qui veulent du contenu qui sort chaque semaine sans y toucher. On produit, on planifie, on poste.",
    liste: [
      "Production mensuelle de visuels et de vidéos",
      "Planification et publication",
      "Cohérence de marque gérée pour toi",
    ],
  },
  {
    badge: "Formation",
    t: "Tu apprends",
    d: "Pour celles qui veulent maîtriser les outils et devenir autonomes, avec les méthodes et le stack qu'InPowher utilise en interne.",
    liste: [
      "Les workflows complets, pas à pas",
      "Le stack exact utilisé chez InPowher",
      "La bibliothèque de prompts et de gabarits",
    ],
  },
];

export const FAQ_STUDIO = [
  {
    q: "C'est de la création ou de l'IA ?",
    a: "De la création. L'IA est un outil parmi d'autres, comme l'appareil photo ou le logiciel de montage. Ce qui fait la qualité, c'est la direction artistique : le cadrage, la lumière, le rythme, le message. L'IA nous permet juste d'aller plus vite et de te coûter moins cher.",
  },
  {
    q: "Faut-il déjà savoir manier ces outils ?",
    a: "Non. Si tu délègues, tu n'as rien à apprendre : on produit pour toi. Si tu apprends, on part de zéro : les méthodes sont pensées pour des entrepreneures, pas pour des techniciennes.",
  },
  {
    q: "Ça marche pour un business de service, pas que pour du produit ?",
    a: "Oui. Coaching, formation, événementiel, consulting : les mises en situation et les contenus storytelling sont exactement pensés pour rendre visible un service qu'on ne peut pas photographier.",
  },
  {
    q: "Je peux utiliser mes propres visuels et ma marque ?",
    a: "C'est même recommandé. Tes photos, ton logo, tes couleurs servent de base : on décline ton univers, on ne le remplace pas. Le résultat reste ta marque, en plus cohérente.",
  },
  {
    q: "Je peux passer de la délégation à la formation ?",
    a: "Oui, et beaucoup le font. Certaines commencent en délégation le temps de souffler, puis se forment. D'autres font l'inverse. Tu changes de formule quand tu veux, on ajuste ensemble.",
  },
];

/* ---------- Les outils de croissance offerts ---------- */

/** Les quatre familles de la bibliothèque, dans l'ordre d'affichage. */
export const THEMES = ["Mindset", "Marketing", "IA", "Système"] as const;
export type Theme = (typeof THEMES)[number];

export interface Ressource {
  /** L'identifiant qui part dans le CRM quand une visiteuse la débloque. */
  cle: string;
  titre: string;
  /** Le format, affiché en pastille sur l'image : « Guide PDF », « Playbook », « Vidéo »… */
  type: string;
  /** La famille, qui sert de filtre. */
  theme: Theme;
  desc: string;
  /** Le verbe du bouton une fois débloqué. */
  action: string;
  image: string;
  /**
   * Le lien direct (Drive, Bunny, Notion…). Tant qu'il est vide, la ressource
   * est annoncée comme envoyée par e-mail — ce qui est vrai tant que ton CRM
   * fait l'envoi. Dès que tu as l'URL, colle-la ici et le bouton l'ouvre.
   */
  lien?: string;
}

export const RESSOURCES: Ressource[] = [
  {
    cle: "21-canaux",
    titre: "Les 21 canaux d'acquisition client",
    type: "Guide PDF",
    theme: "Marketing",
    desc: "La liste complète des leviers qu'on teste sur le terrain : organique, payant, partenariats, terrain. À toi de trouver les tiens.",
    action: "Télécharger",
    image: `${MEDIA}/images/trip/cover.jpg`,
    lien: "https://drive.google.com/file/d/1J145fUDUl_B2W5j5YTqDkQx8f9rLL52r/view",
  },
  {
    cle: "reconstruire-sa-vision",
    titre: "Reconstruire sa vision et ta perception de toi",
    type: "Playbook",
    theme: "Mindset",
    desc: "Vingt pages pour réévaluer ta vision, réaligner tes priorités et décider qui tu veux devenir. Un outil de travail, pas une lecture.",
    action: "Télécharger",
    image: `${MEDIA}/images/ecole/ecole-cowork.jpg`,
    lien: "https://drive.google.com/file/d/1efJspgGeqmvjlsIRVKzL6ma4SLxwRr50/view",
  },
];

/**
 * Les filtres affichés : « Tout », puis les familles qui ont au moins une
 * ressource. Une famille vide n'apparaît pas — elle arrive toute seule le jour
 * où tu y ajoutes quelque chose.
 */
export const FILTRES_RESSOURCE = [
  "Tout",
  ...THEMES.filter((t) => RESSOURCES.some((r) => r.theme === t)),
];
