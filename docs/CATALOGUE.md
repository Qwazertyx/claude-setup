# Catalogue

État au 26 décembre 2026. « Coût » : tokens ajoutés à chaque session où le plugin est actif, d'après `claude plugin details`.

## Déjà installé avant ce dépôt

| Élément | Rôle | Avis |
|---|---|---|
| `vercel` (3 900 tokens, partout) | 40 skills Vercel | À limiter aux projets web, voir plus bas |
| `linkedin-skills` (compte claude.ai) | 12 skills LinkedIn | À garder pour écrire sur LinkedIn |
| Skills du compte : docx, pdf, pptx, xlsx, deep-research, skill-creator... | Documents, recherche | À garder, gérés par claude.ai |
| Connecteurs Gmail, Drive, Spotify | Mails, fichiers, musique | À garder. Désactive avec `/mcp` ceux qui ne servent pas |
| Claude in Chrome | Sites où tu es connecté | À garder |
| wmux et ses hooks | Fenêtres et notifications | À garder, l'installeur n'y touche pas |

Pour ne plus charger Vercel partout, une fois le pack `web` installé dans tes projets web :
`claude plugin uninstall vercel@claude-plugins-official`

## Dans les packs

| Catégorie | Plugin | Source | Coût |
|---|---|---|---|
| Web | `frontend-design` | Anthropic | 60 |
| Web | `playwright` | Microsoft, catalogue officiel | outils MCP |
| Web | `vercel` | Vercel, catalogue officiel | 3 900 |
| Web | `typescript-lsp` | Anthropic | 0 |
| Web | [`emil-design`](https://github.com/emilkowalski/skills) : 5 skills sur 23 | Tiers, MIT | 500 |
| Web | [`web-guidelines`](https://github.com/vercel-labs/agent-skills) : 1 skill sur 9 | Vercel | 60 |
| Web 3D | [`threejs-skills`](https://github.com/CloudAI-X/threejs-skills) | Tiers, MIT | 1 400 |
| Jeux | [`godot-prompter`](https://github.com/jame581/GodotPrompter) | Tiers, MIT | 6 700 |
| Jeux | [`minecraft-codex-skills`](https://github.com/Jahrome907/minecraft-agent-skills) | Tiers, MIT | 900 |
| Python | `pyright-lsp` | Anthropic | 0 |
| Tests auto | [`rf-agentskills`](https://github.com/manykarim/robotframework-agentskills) | Tiers, Apache-2.0 | 500 |
| Système | `rust-analyzer-lsp`, `clangd-lsp` | Anthropic | 0 |
| Vidéo | [`hyperframes`](https://github.com/heygen-com/hyperframes) | HeyGen, catalogue officiel | 2 700 |

Les plugins listés dans ce dépôt (tiers, et `web-guidelines` de Vercel) sont épinglés à un commit. Claude a cherché des commandes suspectes dans leurs fichiers et regardé leurs hooks, sans relire chaque ligne. Deux ont des hooks :

- `godot-prompter` détecte un projet Godot au démarrage et ajoute un rappel.
- `rf-agentskills` contrôle les fichiers `.robot` après chaque modification, avec les outils installés dans le projet.

## À ajouter selon le besoin

Installation : `claude plugin install <nom>@claude-plugins-official --scope project`

| Plugin | Quand |
|---|---|
| `context7` | Bibliothèque récente que Claude connaît mal |
| `chrome-devtools-mcp` | Site lent, analyse de performances |
| `supabase` ou `neon` | Le projet a une base de données |
| `huggingface-skills` | Entraîner ou publier un modèle |
| `security-guidance` | Site public avec comptes ou paiements. Consomme du quota à chaque relecture |
| `superpowers` | Gros projet de plusieurs jours, avec plan et tests d'abord. Lourd pour un petit |
| `session-report` | Comprendre où part ton quota |
| `unity` | Seulement avec Unity et un PC plus puissant |

## Sur skills.sh

[skills.sh](https://skills.sh) classe les skills par nombre d'installations. C'est un signe de popularité, pas de qualité ni de sécurité. Vu le 26 décembre 2026, à ajouter au cas par cas dans un projet :

| Skill | Quand | Commande |
|---|---|---|
| `grilling` | Se faire interroger à fond sur une idée avant de construire | `npx skills add mattpocock/skills@grilling -a claude-code` |
| `seo-audit` | Site public à référencer | `npx skills add coreyhaines31/marketingskills@seo-audit -a claude-code` |
| `playwright-cli` | Piloter un navigateur en ligne de commande plutôt que par MCP | `npx skills add microsoft/playwright-cli@playwright-cli -a claude-code` |
| `remotion-best-practices` | Vidéo écrite en React | `npx skills add remotion-dev/skills@remotion-best-practices -a claude-code` |
| `rust-best-practices` | Gros projet Rust | `npx skills add apollographql/skills@rust-best-practices -a claude-code` |

Seul `grilling` a été lu en entier. Les skills Three.js et Minecraft les plus installés du site sont déjà dans les packs. Pour Godot, le plus installé (`awesome-gamedev-agent-skills`) ferait doublon avec `godot-prompter`.

## Mods

Un mod modifie l'interface de Claude Code et s'exécute avec tous tes droits. Le setup n'en installe aucun ; `/diff` est déjà intégré.

[Trois exemples d'Anthropic](https://github.com/anthropics/claude-code-playground/tree/main/claude-code/mods), non testés ici :

- `token-weather` : remplissage du contexte, affiché au-dessus du message.
- `replay-theater` : revoir les modifications du dernier tour.
- `blast-radius` : montre ce qu'une commande risquée va supprimer. Il appelle `bash` et `sleep`, donc à essayer avec prudence sous Windows.

Pour en créer un, décris-le à Claude : « fais-moi un mod qui... ».

## Écarté

- **Installer tous les packs partout** : plus de 15 000 tokens par session, et des skills qui se déclenchent hors sujet.
- **Unreal Engine 5** : 6 Go de RAM utilisables et une carte intégrée ne suffisent pas.
- **Grandes listes de skills « awesome »** : qualité inégale, et chaque skill est du texte que Claude suit.
- **`code-review` et `skill-creator` du catalogue** : déjà fournis par `/code-review` et par ton compte.
