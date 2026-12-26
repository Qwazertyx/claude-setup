---
name: site-web
description: Méthode pour créer ou refondre un site ou une app web, du choix du design à la mise en ligne sur Vercel. À utiliser pour tout nouveau site, portfolio, landing page, dashboard ou refonte visuelle.
---

# Site web

**Design d'abord, si le visuel compte**
- Propose 3 directions vraiment différentes sous forme de prototypes ouvrables, pas de descriptions. Laisse choisir, puis construis.
- Goût de l'utilisateur : original et impressionnant, mais adulte et réaliste. Pas d'icônes enfantines, pas de rendu « généré par IA » (dégradé violet, cartes identiques partout, emojis en guise d'icônes).
- Pour comparer les versions d'un seul élément (carte, menu, bouton), propose à l'utilisateur de taper `/emil-design:prototype`.
- Si un `DESIGN.md` existe dans le projet, il fait foi.

**Technique**
- Site simple : HTML, CSS et JS sans framework. Next.js seulement s'il y a des routes, des données ou un serveur.
- Next.js récent diffère de ce que tu as appris : lis `node_modules/next/dist/docs/` si le dossier existe.
- 3D : prévois une version légère (mobile, carte graphique intégrée) et respecte `prefers-reduced-motion`.

**API externes**
- Lis les conditions d'utilisation avant de coder, surtout pour un site public. Certaines interdisent une clé personnelle sur un site ouvert à tous.
- Note la durée de vie des clés. Une clé de développement qui expire en 24 h casse toute mise à jour automatique.
- Clés côté serveur uniquement, jamais dans le code envoyé au navigateur.

**Vérifier**
- Build, typage et lint, puis captures à 390 px et 1440 px de large, console sans erreur, liens testés.
- Avant la mise en ligne, passe le skill `web-design-guidelines` sur les pages principales (accessibilité, formulaires, mobile).
- Un seul navigateur ouvert à la fois, et ferme-le : la machine manque de mémoire.
- Après la mise en ligne, refais le parcours principal sur la vraie adresse.
