export const MOIS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];

// Le plan d'exemple : un canal par ligne ; de / a = colonnes de la grille, 1 = janvier.
export const PLAN = [
  { canal: "Votre site", messages: [{ texte: "Ce que vous proposez", de: 1, a: 7 }] },
  {
    canal: "Vos réseaux",
    messages: [
      { texte: "Vos coulisses", de: 1, a: 3 },
      { texte: "Vos idées", de: 3, a: 5 },
      { texte: "Votre nouveauté", de: 5, a: 7 },
    ],
  },
  { canal: "La presse", messages: [{ texte: "Votre nouveauté", de: 4, a: 6 }] },
  {
    canal: "Vos partenaires",
    messages: [
      { texte: "Vos valeurs", de: 2, a: 4 },
      { texte: "Votre nouveauté", de: 5, a: 7 },
    ],
  },
];
