---
name: bilan
description: Fait le bilan d'une session ou d'un projet et améliore le setup Claude (CLAUDE.md, skills de claude-setup, versions des skills tiers).
disable-model-invocation: true
---

# Bilan

1. Relis la session. Relève ce qui a dû être corrigé deux fois, ce qui a bloqué, et ce qui a bien marché.
2. Range chaque leçon au bon endroit, ou jette-la :
   - propre au projet → son `CLAUDE.md` ;
   - propre à un type de projet → le skill du pack concerné dans `claude-setup` ;
   - valable partout → `global/mon-setup.md` dans `claude-setup` ;
   - règle sans aucune exception → un hook ou une règle `deny`, pas du texte.
3. Pour chaque ajout, cherche une ligne à supprimer. `global/mon-setup.md` reste sous 40 lignes.
4. Montre le diff et attends l'accord avant de pousser `claude-setup`. Augmente `version` dans le `plugin.json` de chaque pack modifié, sinon la mise à jour n'arrive pas.

## Mettre à jour les skills tiers

Ils sont épinglés par `sha` dans `.claude-plugin/marketplace.json`, car un skill est du texte que Claude suit et un hook est du code qui s'exécute. Pour chacun : clone le dépôt, lis `git diff <ancien sha>..HEAD` (surtout `hooks/`, `.mcp.json` et les scripts), puis change le `sha` si rien n'est suspect.
