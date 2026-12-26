# Prérequis par pack (Windows)

Vérifie ce qui est déjà installé avant de proposer une commande.

| Pack | À installer |
|---|---|
| `web`, `web-3d` | `npm i -g typescript typescript-language-server`, puis `npx vercel login` |
| `python-ia` | `npm i -g pyright` |
| `qa-robot` | Comme `python-ia`, plus `pip install "robotcode[all]>=2.8"` dans le `.venv` du projet |
| `jeu-godot` | Rien : Claude télécharge Godot et ses modèles d'export dans `.tools/` du projet |
| `minecraft` | Un JDK adapté à la version de Minecraft, par exemple `winget install EclipseAdoptium.Temurin.21.JDK` |
| `rust-cpp` | Rust : `winget install Rustlang.Rustup`, puis `rustup component add rust-analyzer`. C/C++ : `winget install LLVM.LLVM` |
| `video` | Node 22 ou plus (`winget install OpenJS.NodeJS.LTS`) et `winget install Gyan.FFmpeg` |
