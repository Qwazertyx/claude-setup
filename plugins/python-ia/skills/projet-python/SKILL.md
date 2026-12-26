---
name: projet-python
description: Méthode pour un projet Python - data, machine learning, bot, évaluation de modèles, automatisation ou tests Robot Framework. À utiliser au début d'un projet Python ou d'un script qui modifie beaucoup de fichiers.
---

# Projet Python

- **Environnement** : un `.venv` par projet, dépendances dans `pyproject.toml` ou `requirements.txt`. Rien d'installé globalement.
- **Machine** : 6 Go de RAM utilisables, pas de carte NVIDIA. Fais tourner les petits modèles en local et prévois Colab ou une API pour le reste. Teste d'abord sur un échantillon.
- **ML** : annonce une référence simple avant le modèle, garde un jeu de test jamais touché, fixe les graines, et enregistre les scores dans un fichier.
- **Robot Framework** : `robot --dryrun` d'abord, puis `pabot` pour paralléliser. Attentes explicites, jamais de `Sleep`.
- **Script qui déplace ou supprime des fichiers** : simulation d'abord, journal pour annuler, contrôle par empreinte avant toute suppression. Pour une clé DJ, ne touche pas aux dossiers `PIONEER` : rekordbox y garde les chemins des morceaux.
- **Vérifier** : `pytest` ou un petit script d'assertions, lancé avant de dire que c'est fini.
