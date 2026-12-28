# Install and use StudySpark skills

## Requirements

Use Node.js 22.20 or newer and the Vercel Skills CLI. The CLI supports project-scoped installs and Codex.

## Inspect the available skills

From the target application directory:

```bash
npx skills add thearyanraj09-web/StudySpark-Skills --list
```

## Recommended web-design pack for Codex

This installs the skills most relevant to premium UI/UX and frontend work into the current project:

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

To install every skill in this repository instead:

```bash
npx skills add thearyanraj09-web/StudySpark-Skills --all --agent codex -y
```

Project scope is the default; do not add `-g` unless you intentionally want the skills available across all projects.

## Verify the install

```bash
npx skills list
```

After installation, the agent can select skills based on each skill's description. You can also name the skill in your prompt, for example:

> Use premium-web-design-workflow, web-design-foundations, design-taste-frontend, and vercel-react-best-practices to redesign this page without changing its behaviour.

## Add repository instructions to the target app

Copy this repository's `AGENTS.md` into the target application root, or merge its guidance into the application's existing `AGENTS.md`. Keep existing project instructions; do not overwrite them blindly.

## Runtime libraries are separate

The following are implementation libraries, not agent skills:

- GSAP: add `gsap` only for complex timeline or scroll choreography.
- Three.js: add `three` only when the app needs real 3D rendering.
- React Three Fiber: add `@react-three/fiber` only in a React project that needs Three.js scenes.
- Paper Shaders: add `@paper-design/shaders-react` or `@paper-design/shaders` only for a concrete shader effect.
- shadcn/ui: use its CLI only if the application is adopting or already uses the shadcn component system.

Check the project's existing package manager, dependencies, and framework compatibility before installing any runtime package. None of these packages is installed automatically by this skills repository.

## Vercel deployment note

Agent skills are development-time instructions for coding agents. Vercel does not execute them as part of the deployed website. Installing a skill pack does not change the website bundle or deploy the application.
