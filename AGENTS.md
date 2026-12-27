# Architecture

- Direction artistique 2026 : toutes les pages passent par `<Da26Layout>` (`src/components/da-2026/`). Les styles sont scopés sous `.da26` ; `socle.css` et `pages.css` (`src/styles/da-2026/`) sont chargées par `__root.tsx`. Pour une nouvelle page, partir des briques de `Briques.tsx` (`Tete`, `Bande`, `Duo`, `Foire`, `Billets`, `Fin`).
- Seuls l'accueil et les deux pages d'offres ont leur propre feuille en plus ; jetons, boutons, en-tête et pied de page restent dans le socle, pour n'avoir qu'un endroit à changer.
