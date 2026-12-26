---
name: demarrer-projet
description: Démarre un nouveau projet (site, app, jeu, mod, bot, script...) ou prépare un dépôt existant pour Claude. Choisit les plugins utiles, cadre le besoin, crée le CLAUDE.md et la commande de vérification. À utiliser quand l'utilisateur veut créer un projet depuis zéro.
argument-hint: [idée du projet]
---

# Démarrer un projet

Idée : $ARGUMENTS

1. **Regarder ce qui existe.** Lis le dossier s'il n'est pas vide. Pour une idée qui a sûrement déjà été faite (mod, outil, bot), fais une recherche rapide et dis ce qu'on peut réutiliser.

2. **Choisir un seul pack**, installé dans le projet et non partout :

   | Projet | Pack |
   |---|---|
   | Site, app web, dashboard | `web` |
   | Site avec de la 3D | `web-3d` |
   | Jeu vidéo | `jeu-godot` |
   | Mod, plugin ou serveur Minecraft | `minecraft` |
   | Data, ML, bot, automatisation | `python-ia` |
   | Tests Robot Framework | `qa-robot` |
   | Rust, C, C++ | `rust-cpp` |
   | Montage vidéo | `video` |

   Depuis le dossier du projet : `claude plugin install <pack>@vico --scope project`. Demande ensuite à l'utilisateur de taper `/reload-plugins` : tu ne peux pas le faire à sa place. Vérifie les prérequis du pack dans [prerequis.md](prerequis.md).

3. **Vérifier les accès avant de coder** : `gh auth status`, l'identité git, et selon le projet le login Vercel ou la clé API. S'il manque un accès, donne la commande exacte à taper avec `!` devant. Découvrir ça au moment de publier coûte beaucoup plus cher.

4. **Cadrer.** Pose en une seule fois 2 à 4 questions, seulement sur ce qui change le résultat et que toi seul ne peux pas décider : public visé, direction artistique, public ou privé, ce qui est hors sujet. Décide seul de la technique, en tenant compte de la machine.

5. **Écrire un `CLAUDE.md` de moins de 40 lignes** en partant de [modele-CLAUDE.md](modele-CLAUDE.md). N'y mets rien que le code montre déjà.

6. **Construire la plus petite version essayable**, avec une vérification que tu peux lancer toi-même (test, build, capture d'écran). Montre-la avant d'ajouter le reste.
