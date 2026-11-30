# Vorlage für Web-Repos von Vänkrets

Aus diesem Template-Repository entstehen die öffentlichen Web-Projekte in `vaenkrets-werk`.

- `ci` prüft jeden Pull Request und jeden Push auf `main`: Lint, Tests und Build, falls es eine `package.json` gibt, dazu gitleaks, semgrep, osv-scanner und eine SBOM.
- `pages` veröffentlicht `main` auf GitHub Pages: mit `package.json` aus `dist/`, sonst `*.html`, `*.css` und `assets/`.
- Das Ruleset `main-tore` lässt Änderungen an `main` nur per Pull Request zu und verlangt `ci`, `qa-gate` und `security-gate`. Setzen: `QA_APP_ID=<id> SECURITY_APP_ID=<id> scripts/apply-ruleset.sh <owner/repo>`.
