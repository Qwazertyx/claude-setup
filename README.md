# claude-setup

Mon setup Claude Code : mes préférences, une méthode par type de projet et les skills utiles, rangés par catégorie. Lecture : 3 minutes.

## Installer

Il faut [Claude Code](https://code.claude.com/docs), Node, Git et GitHub CLI connecté (`gh auth login`).

```powershell
gh repo clone Qwazertyx/claude-setup C:\code\claude-setup
node C:\code\claude-setup\install.mjs
```

Ou dis simplement à Claude : *« Clone Qwazertyx/claude-setup avec gh et installe-le. »*

L'installeur ajoute le pack `base`, copie [mes préférences](global/mon-setup.md) dans `~/.claude/rules/` et interdit la lecture des `.env`. Il garde tes réglages existants, et `--dry-run` montre ce qu'il ferait.

## Démarrer un projet

```
/base:demarrer-projet un jeu de course en 2D pour mes amis
```

Claude choisit le pack, vérifie les accès, pose ses questions, écrit le `CLAUDE.md` et construit une première version.

## Les packs

Un seul par projet : chaque skill installé prend de la place dans toutes les sessions.

```powershell
claude plugin install web@vico --scope project
```

| Catégorie | Pack | Contenu |
|---|---|---|
| Partout | `base` | `/base:demarrer-projet`, `/base:livrer`, `/base:bilan` |
| Web | `web` | Ma méthode, design, audit d'interface, Playwright, Vercel, TypeScript |
| Web 3D | `web-3d` | `web` + 18 skills Three.js |
| Jeux vidéo | `jeu-godot` | Ma méthode + 60 skills Godot |
| Jeux vidéo | `minecraft` | Ma méthode + 13 skills Fabric, NeoForge et Paper |
| Python, IA | `python-ia` | Ma méthode + Pyright |
| Tests auto | `qa-robot` | `python-ia` + skills Robot Framework |
| Système | `rust-cpp` | rust-analyzer, clangd |
| Vidéo | `video` | HyperFrames |

[Prérequis par pack](plugins/base/skills/demarrer-projet/prerequis.md) · [Tout ce qui est installé, conseillé ou écarté](docs/CATALOGUE.md)

## Les 7 règles qui changent le résultat

1. **Donne une vérification.** « Lance les tests et continue jusqu'à ce qu'ils passent. » C'est ce qui compte le plus : sans elle, le testeur, c'est toi.
2. **Dis à quoi ressemble la fin.** Pour qui, sur quelle machine, ce qui est hors sujet.
3. **Idée floue ?** « Interroge-moi, puis écris SPEC.md. » Construis ensuite dans une nouvelle session.
4. **Demande des prototypes, pas des descriptions**, dès que le visuel compte.
5. **Une tâche, une session.** `/clear` entre deux sujets.
6. **Deux corrections ratées ? Recommence.** `/clear` et un meilleur message valent mieux qu'une troisième correction.
7. **Garde le `CLAUDE.md` court** : commandes, décisions, pièges. Une règle sans exception va dans un hook ou un `deny`.

**Un bon message :** *« Dans le menu solo, Tab ne change pas de personnage. Écris un test qui le reproduit, corrige, puis donne-moi un exe. »*

## Commandes utiles

| Commande | Quand |
|---|---|
| `Échap`, puis `/rewind` | Claude part dans la mauvaise direction |
| `Maj+Tab` | Changer de mode (plan, auto, manuel) |
| `/effort high` ou `low` | Bug difficile, ou essais rapides |
| `/code-review` | Avant de publier |
| `/verify` | Faire lancer et essayer l'app par Claude |
| `/goal <condition>` | Long travail sans surveillance |
| `/usage` | Voir ce qui consomme ton quota |
| `/context` | Voir ce qui remplit la session |
| `claude --continue` | Reprendre la dernière session du dossier |
| `claude --chrome` | Laisser Claude utiliser ton Chrome (pas sous WSL) |
| `! <commande>` | Lancer une commande toi-même, par exemple `! gh auth login` |

## Garder le setup à jour

- Besoin d'autre chose : `npx skills find <sujet>` cherche sur [skills.sh](https://skills.sh). Lis un skill avant de l'installer.
- Après un projet : `/base:bilan` range les leçons au bon endroit.
- Après une modification du dépôt : `git pull`, puis relance `node install.mjs`. Pour un pack : `claude plugin update web@vico --scope project`.

D'où viennent ces conseils : [leçons de mes projets](docs/LECONS.md) et [doc officielle](https://code.claude.com/docs/en/best-practices).
