# Agent Instructions

This repository is a reusable agent-skill pack. Its skills are stored in `.agents/skills/`.

## For web-design and frontend tasks

1. Start with `.agents/skills/premium-web-design-workflow/SKILL.md`.
2. Use `.agents/skills/web-design-foundations/SKILL.md` for the design process and quality checklist.
3. Read the specialist skill that matches the task; do not load every skill for every change.
4. Inspect the target application's existing framework, package manager, routes, design tokens, component library, and interactions before changing code.
5. Keep upstream source files and licenses intact. Use the source registry in `docs/WEB_DESIGN_SKILL_SOURCES.md` to distinguish installed skills from references and runtime libraries.
6. Do not install GSAP, Three.js, React Three Fiber, Paper Shaders, or shadcn/ui into an application unless the feature and existing stack require them.
7. Preserve existing behaviour, mobile support, accessibility, and performance.

## Validation

Run `node scripts/validate-skills.mjs` before merging skill-pack changes.
