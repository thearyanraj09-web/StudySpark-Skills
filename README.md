# StudySpark-Skills

A Codex-ready skill pack for premium frontend, UI/UX, animation, quality engineering, and StudySpark product work.

## Quick start

From the root of the target application, inspect the available skills:

```bash
npx skills add thearyanraj09-web/StudySpark-Skills --list
```

Install the recommended web-design pack into the current Codex project:

```bash
npx skills add thearyanraj09-web/StudySpark-Skills \
  --skill premium-web-design-workflow \
  --skill web-design-foundations \
  --skill design-taste-frontend \
  --skill frontend-design \
  --skill ui-ux-pro-max \
  --skill ui-styling \
  --skill design-system \
  --skill brand \
  --skill no-ai-design-slop \
  --skill vercel-react-best-practices \
  --skill web-design-guidelines \
  --skill accessibility \
  --skill performance \
  --skill core-web-vitals \
  --skill web-quality-audit \
  --skill motion-ref \
  --skill playwright-skill \
  --agent codex -y
```

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for installing all skills, adding repository instructions, verifying the install, and understanding runtime-library requirements.

## Repository layout

- `.agents/skills/` — 26 top-level project skills and their supporting files.
- `skills-lock.json` — pinned upstream metadata for the selected lock-managed skills.
- `AGENTS.md` — instructions for agents working in this skill repository.
- `docs/WEB_DESIGN_SKILL_SOURCES.md` — the 21 requested upstream sources and their integration status.
- `docs/web-design-skill-sources.json` — machine-readable source registry.
- `docs/INSTALLATION.md` — installation and usage guide.
- `scripts/validate-skills.mjs` — validates skill frontmatter, unique names, and the 21-source registry.
- `.github/workflows/validate-skills.yml` — runs validation on pushes and pull requests.

## Validation

Requires Node.js 22 or later:

```bash
node scripts/validate-skills.mjs
```

## Important distinctions

Not every one of the 21 upstream repositories is itself an agent skill. GSAP, Three.js, React Three Fiber, and Paper Shaders are application libraries; Awesome Design MD is a reference catalogue. Those are registered for selective use and are not blindly installed into every project.

Skills are development-time instructions for coding agents. They do not run inside a deployed Vercel website. Runtime packages must be selected and added to the application separately.
