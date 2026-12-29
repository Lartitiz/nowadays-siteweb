const MOIS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

/** « 2026-08-03 » devient « 3 août 2026 ». */
export function dateFr(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
}

/** « 2026-12-29T21:00:00+00:00 » devient « décembre 2026 ». */
export function moisFr(iso: string): string {
  return `${MOIS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
}
