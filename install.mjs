#!/usr/bin/env node
// Installe le setup : node install.mjs [--dry-run]
// Relançable sans risque : met à jour ce qui existe, ne supprime rien.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dry = process.argv.includes("--dry-run");
const here = dirname(fileURLToPath(import.meta.url));
const config = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
const DENY = ["Read(**/.env)", "Read(**/.env.local)", "Read(**/.env.production)"];

const run = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const attempt = (cmd, args) => { try { return run(cmd, args); } catch { return null; } };
const claude = (...args) => {
  console.log(`  claude ${args.join(" ")}`);
  if (!dry) run("claude", args);
};

if (attempt("claude", ["--version"]) === null) {
  console.error("Claude Code est introuvable. PowerShell : irm https://claude.ai/install.ps1 | iex");
  process.exit(1);
}

try {
  console.log("1. Plugins");
  const known = JSON.parse(run("claude", ["plugin", "marketplace", "list", "--json"])).map((m) => m.name);
  if (!known.includes("claude-plugins-official"))
    claude("plugin", "marketplace", "add", "anthropics/claude-plugins-official");
  if (known.includes("vico")) claude("plugin", "marketplace", "update", "vico");
  else claude("plugin", "marketplace", "add", process.env.SETUP_SOURCE || "Qwazertyx/claude-setup");
  claude("plugin", "install", "base@vico");
  if (known.includes("vico")) claude("plugin", "update", "base@vico");
} catch (e) {
  console.error(`Échec : ${e.stderr || e.message}`);
  process.exit(1);
}

console.log("2. Préférences personnelles");
const rules = join(config, "rules", "mon-setup.md");
console.log(`  ${rules}`);
if (!dry) {
  mkdirSync(dirname(rules), { recursive: true });
  copyFileSync(join(here, "global", "mon-setup.md"), rules);
}

console.log("3. Lecture des .env bloquée");
const file = join(config, "settings.json");
const settings = existsSync(file) ? JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")) : {};
const deny = settings.permissions?.deny ?? [];
const missing = DENY.filter((rule) => !deny.includes(rule));
if (missing.length === 0) console.log("  déjà en place");
else {
  console.log(`  ${file} : + ${missing.join(", ")}`);
  if (!dry) {
    if (existsSync(file)) copyFileSync(file, `${file}.bak-claude-setup`);
    settings.permissions = { ...settings.permissions, deny: [...deny, ...missing] };
    writeFileSync(file, JSON.stringify(settings, null, 2) + "\n");
  }
}

console.log("4. Contrôles");
const check = (ok, label, fix) => console.log(ok ? `  OK  ${label}` : `  !!  ${label} -> ${fix}`);
check(attempt("gh", ["auth", "status"]) !== null, "GitHub connecté", "gh auth login");
check(attempt("git", ["config", "--global", "user.email"]), "identité git", 'git config --global user.name "..." ; git config --global user.email "..."');

console.log(dry ? "\nSimulation : rien n'a été modifié." : "\nTerminé. Ouvre une nouvelle session, puis : /base:demarrer-projet <ton idée>");
