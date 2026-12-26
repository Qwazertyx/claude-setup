# claude-setup : marketplace de plugins Claude Code et préférences personnelles

## Si l'utilisateur demande d'installer ce dépôt
1. `node install.mjs --dry-run`, montre le résumé, puis `node install.mjs`.
2. Corrige avec l'utilisateur les lignes `!!`.
3. Dis-lui d'ouvrir une nouvelle session et de lancer `/base:demarrer-projet <idée>`.

## Commandes
- Vérifier : `claude plugin validate .` puis `claude plugin validate plugins/<pack>`
- Tester sans toucher à la vraie config : définir `CLAUDE_CONFIG_DIR` vers un dossier vide et `SETUP_SOURCE` vers ce dépôt, puis `node install.mjs`

## Règles
- Un skill ne contient que ce que Claude ne peut pas deviner : goûts, machine, pièges vécus.
- Tout pack modifié change de `version` dans son `plugin.json`, sinon la mise à jour n'arrive pas.
- Plugins tiers : toujours épinglés par `sha`, diff relu avant de changer (`/base:bilan`).
- Le README se lit en 3 minutes. Les détails vont dans `docs/`.
- Aucune donnée personnelle, clé ou mot de passe.
