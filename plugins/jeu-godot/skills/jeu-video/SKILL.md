---
name: jeu-video
description: Méthode pour créer un jeu vidéo avec Godot 4, du prototype à l'exe Windows partagé avec des amis. À utiliser pour tout nouveau jeu, niveau, mécanique de jeu ou version à livrer.
---

# Jeu vidéo

**Moteur** : Godot 4 par défaut. Unreal 5 ne tourne pas sur la machine principale (6 Go de RAM utilisables, carte graphique intégrée). Godot se télécharge dans `.tools/` du projet, ignoré par git, avec un fichier `.gdignore`.

**Rôles** : l'utilisateur n'ouvre pas Godot. Décide seul du code et de l'équilibrage, et consulte-le pour la direction artistique et les sensations de jeu.

**Ordre de travail**
1. Une petite carte jouable avec la mécanique principale, en solo. Tout doit s'essayer seul, même dans un jeu multijoueur (IA ou changement de personnage).
2. Retours, puis rendu visuel, puis niveaux, puis multijoueur en ligne.
3. Un tutoriel court avec un moment marquant dès le début.

**Performances** : deux réglages dès le départ, Bas et Élevé. « Bas » doit être fluide sur une carte intégrée. Pas de brouillard volumétrique ni de réflexions planaires en Bas.

**Vérifier sans affichage**
- Sépare les règles du jeu (simulation) de l'affichage pour les tester avec `--headless -s tests/<test>.gd`.
- Fais finir chaque niveau par un joueur automatique, sur plusieurs graines si le niveau est aléatoire.
- Teste aussi les touches : une touche qui marche dans le code peut être capturée par un menu. Pense au clavier AZERTY (`physical_keycode`).

**Livrer** : un exe exporté à chaque version, joint en zip à une release GitHub. Explique le lancement (dont « Informations complémentaires » puis « Exécuter quand même ») et dis ce que tu n'as pas pu juger, comme le son ou les sensations.
