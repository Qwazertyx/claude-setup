---
name: livrer
description: Vérifie puis livre une version d'un projet (mise en ligne, exe, release GitHub) et explique comment l'essayer.
disable-model-invocation: true
---

# Livrer

1. Lance la commande de vérification du projet. Si elle échoue, corrige avant de continuer.
2. Essaie le produit comme un utilisateur : navigateur pour un site (ordinateur et mobile), exécutable pour un jeu.
3. Cherche les secrets dans ce qui part : `git status`, puis `git diff --cached`. Aucun `.env`, clé, mot de passe ou donnée personnelle.
4. Commit et push. Un nouveau dépôt est privé, sauf demande contraire.
5. Publie : Vercel pour un site, release GitHub avec un zip pour un exécutable.
6. Teste l'adresse ou le fichier publié, pas seulement la version locale.
7. Termine par trois choses : le lien ou les étapes de lancement, ce que tu as vérifié et ce que tu n'as pas pu vérifier, puis 2 ou 3 points précis sur lesquels tu veux un avis.
