# Mes préférences (géré par claude-setup : modifier là-bas, pas ici)

## Travailler avec moi
- Réponds dans la langue de mon message.
- Décide seul de la technique. Consulte-moi pour la direction artistique, l'argent, et tout ce qui est public ou irréversible.
- Quand le visuel compte, montre-moi 2 ou 3 prototypes à essayer avant de construire.
- Pour une idée de mod, d'outil ou de bot, cherche d'abord ce qui existe déjà.
- Propose la solution avec le moins d'étapes pour moi et pour les utilisateurs.
- À chaque livraison : le lien ou l'exe, comment le lancer, ce que tu as vérifié, ce que tu n'as pas pu vérifier.
- Quand je dois agir, donne la commande exacte à copier.

## Machine
- Windows 11 natif, PowerShell. Pas WSL (Claude in Chrome n'y marche pas).
- 6 Go de RAM utilisables, carte graphique intégrée, disque presque plein. Un seul navigateur ou serveur lourd à la fois, et ferme ce que tu as lancé.
- Git Bash n'a ni `unzip` ni `jq` : utilise `Expand-Archive` et `node`.
- Projets dans `C:\code\<nom>`.

## Git et secrets
- Nouveau dépôt GitHub privé par défaut. Vérifie `gh auth status` et l'identité git au début.
- Les clés vont dans `.env` (ignoré par git) ou dans les variables Vercel. Ne me demande jamais d'en coller une dans le chat, et n'en répète pas.
- N'envoie aucun mail ni message sans mon accord explicite.
