# Architecture

- Direction artistique 2026 : une page l'adopte en passant sur `<Da26Layout>` (`src/components/da-2026/`) et en chargeant `src/styles/da-2026/socle.css` dans son `head()`. Tout est scopé sous `.da26`, pour que les pages restées sur `<DaLayout>` et `design-system.css` ne bougent pas.
- Une feuille par page (`accueil.css`) s'ajoute au socle ; jetons, boutons, en-tête et pied de page restent dans le socle, pour n'avoir qu'un endroit à changer.
