export interface Univers {
  id: string;
  court: string;
  surtitre: string;
  titre: string;
  texte: string;
  benefices: string[];
  moment: string;
  photo: string;
  couleur: string;
  vedette: string; // identifiant du produit montré dans « Objectifs »
}

export const UNIVERS: Univers[] = [
  {
    id: "proteines", court: "Protéines", surtitre: "Muscle & récupération",
    titre: "Trouve ton partenaire protéiné",
    texte: "Les protéines apportent à tes muscles de quoi se construire et se réparer après l'effort. Whey, isolat ou végétale : choisis celle qui colle à ton objectif.",
    benefices: ["Construire du muscle", "Mieux récupérer", "Compléter tes repas"],
    moment: "Après la séance ou en collation",
    photo: "/img/univers/proteines.jpg", couleur: "#FF6A3D", vedette: "21652",
  },
  {
    id: "masse", court: "Prise de masse", surtitre: "Prise de masse",
    titre: "Prends du poids, prends de la force",
    texte: "Les gainers réunissent protéines, glucides et calories dans un shaker. Utiles quand les repas ne suffisent pas pour prendre du poids.",
    benefices: ["Augmenter tes calories", "Soutenir la prise de muscle", "Refaire tes réserves"],
    moment: "Entre les repas ou après la séance",
    photo: "/img/univers/masse.jpg", couleur: "#F5B52E", vedette: "21657",
  },
  {
    id: "energie", court: "Pré-workout", surtitre: "Énergie",
    titre: "Entre dans ta séance à fond",
    texte: "Les pré-workouts t'aident à démarrer fort et à rester concentré. Il existe aussi des formules « pump » sans caféine pour les entraînements du soir.",
    benefices: ["Plus d'énergie", "Meilleure concentration", "Sensation de congestion"],
    moment: "20 à 30 minutes avant l'entraînement",
    photo: "/img/univers/energie.jpg", couleur: "#E8395B", vedette: "21633",
  },
  {
    id: "recuperation", court: "Force & récupération", surtitre: "Force & récupération",
    titre: "Soutiens tes performances",
    texte: "La créatine accompagne la force sur les efforts courts et intenses. Les acides aminés (EAA, BCAA) accompagnent la récupération pendant et après l'effort.",
    benefices: ["Force et puissance", "Récupération musculaire", "Endurance à l'effort"],
    moment: "Pendant ou après la séance",
    photo: "/img/univers/recuperation.jpg", couleur: "#2FBF8F", vedette: "22238",
  },
  {
    id: "sante", court: "Santé & minceur", surtitre: "Santé & bien-être",
    titre: "Prends soin de toi, chaque jour",
    texte: "Collagène pour la peau et les articulations, ZMA pour les nuits de récupération, shilajit pour la vitalité, et des formules qui accompagnent la sèche.",
    benefices: ["Peau et articulations", "Sommeil et détente", "Vitalité et silhouette"],
    moment: "Au quotidien, selon le produit",
    photo: "/img/univers/sante.jpg", couleur: "#4C8DFF", vedette: "21499",
  },
];
