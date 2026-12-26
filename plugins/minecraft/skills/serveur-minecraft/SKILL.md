---
name: serveur-minecraft
description: Méthode pour un projet Minecraft (mod, plugin, serveur, datapack), du choix entre mod et plugin jusqu'au test. À utiliser au début de tout projet Minecraft.
---

# Projet Minecraft

1. **Chercher l'existant d'abord** sur Modrinth, CurseForge et GitHub. Donne un tableau : ce que ça fait, ce qui manque, versions, licence. Souvent, assembler deux mods vaut mieux qu'en écrire un.
2. **Trancher selon ce que les joueurs doivent installer** :
   - rien → plugin Paper ou datapack (sons limités à un pack de ressources) ;
   - un mod → Fabric, nécessaire pour l'audio en direct, les nouvelles interfaces ou l'accès au matériel.
3. **Préférer la solution avec le moins d'étapes pour les joueurs.** Si elle demande plusieurs logiciels, cherche plus simple avant de la proposer.
4. **Fixer la version** de Minecraft, du chargeur et de Java dans le `CLAUDE.md`. Presque toutes les erreurs viennent de là.
5. **Vérifier** : `gradlew build`, puis un serveur de test local qui démarre sans erreur dans les logs. Limite sa mémoire (`-Xmx2G`).
