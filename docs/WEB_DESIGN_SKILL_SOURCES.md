# Web design skill sources — integration registry

This catalogue records all 21 upstream repositories requested for the StudySpark web-design workflow.

## Status meaning

- **Installed in this repository** means one or more selected skills from that source are already represented in the current `skills-lock.json` and local `.agents/skills/` tree. It does not mean every skill in that upstream repository is installed.
- **Registered source** means the source is indexed here for discovery; its upstream contents have not been copied wholesale into this repository.
- **Implementation library** means it is code or component material, not an agent skill. Install it in the application only when a specific feature needs it.
- **Design reference collection** means it is a curated design-system reference, not a runnable skill package.

## Agent skill sources

| # | Repository | Role | Current integration |
|---:|---|---|---|
| 1 | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | Lighthouse, accessibility, performance, Core Web Vitals, SEO and quality audits | Installed selected skills: accessibility, best-practices, core-web-vitals, performance, seo, web-quality-audit |
| 2 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Distinctive visual design, art direction and responsive frontend | Installed: design-taste-frontend |
| 3 | [yassirHam/frontend-skills](https://github.com/yassirHam/frontend-skills) | Frontend craft, React/Next.js, GSAP, motion and Three.js skill collection | Installed selected skill: frontend-design |
| 4 | [MengTo/Skills](https://github.com/MengTo/Skills) | Web design, UI craft, image-to-code and 3D interaction skills | Installed selected skills: image-to-code, no-ai-design-slop |
| 5 | [joepUI/motion-ref-skill](https://github.com/joepUI/motion-ref-skill) | Practical UI motion patterns and animation references | Installed: motion-ref |
| 6 | [anthropics/skills](https://github.com/anthropics/skills) | General agent skills, including frontend design and web-artifact workflows | Installed selected skill: pdf; other upstream skills remain available as references |
| 7 | [lackeyjb/playwright-skill](https://github.com/lackeyjb/playwright-skill) | Browser automation, interaction, responsive and regression testing | Installed: playwright-skill |
| 8 | [supabase/agent-skills](https://github.com/supabase/agent-skills) | Supabase development, database and security practices | Installed selected skills: supabase, supabase-postgres-best-practices |
| 9 | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | React/Next.js best practices, web-design guidelines and Vercel optimisation | Installed selected skills: vercel-react-best-practices, web-design-guidelines |
| 10 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable UI styles, design systems, palettes, typography and reasoning rules | Local skill folders are present: banner-design, brand, design, design-system, ui-styling, and ui-ux-pro-max. Their origin/version is not fully represented in skills-lock.json. |
| 11 | [TobiasKulvik/web-design-skills](https://github.com/TobiasKulvik/web-design-skills) | Modular layout, spacing, typography, colour, hierarchy, responsive UI, accessibility and UX skills | Reference only. GitHub reports no licence declaration for this source, so its skill files are not copied into this pack. |
| 12 | [Opikat/design-expert-skill](https://github.com/Opikat/design-expert-skill) | Unified UX strategy, visual craft, design systems and live-site review | Registered source; review upstream scripts and data requirements before installing |
| 13 | [b4Help/WebDesignSkills](https://github.com/b4Help/WebDesignSkills) | Codex workflows, high-end visual design, redesign, motion and design-reference capture | Registered source; select only relevant skills to avoid duplication |
| 14 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Customisable React UI components and shadcn-related agent guidance | Registered component/skill source; not bundled as an installed skill. Use selectively with the app's existing stack. |
| 15 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Curated collection of 134 DESIGN.md reference systems | Registered design-reference collection; select references rather than importing all |
| 16 | [liuchiawei/agent-skills](https://github.com/liuchiawei/agent-skills) | Frontend, design, React, Next.js, Three.js and 3D agent skills | Registered source; 41 SKILL.md files were discovered upstream |
| 17 | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | Motion principles, timing, easing and choreography | Registered source; universal motion guidance |
 
## Implementation libraries — not agent skills

| # | Repository | Role | Integration guidance |
|---:|---|---|---|
| 18 | [greensock/GSAP](https://github.com/greensock/GSAP) | JavaScript animation library | Add GSAP to the application only for complex timelines or scroll choreography |
| 19 | [paper-design/shaders](https://github.com/paper-design/shaders) | Canvas shader backgrounds and visual effects | Use `@paper-design/shaders-react` or `@paper-design/shaders` only when needed; pin the chosen version |
| 20 | [mrdoob/three.js](https://github.com/mrdoob/three.js) | JavaScript 3D rendering library | Add `three` through the app package manager for actual 3D features |
| 21 | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | React renderer for Three.js | Add `@react-three/fiber` and compatible `three` versions only when React-based 3D is required |

## Local skill-pack status

The repository bundles 26 top-level skills under `.agents/skills/`. The `skills-lock.json` file contains 17 pinned upstream entries; some existing local skill folders are not represented as separate lock entries, so review their provenance before changing or redistributing them. The local `web-design-foundations` and `premium-web-design-workflow` skills provide the primary entry points.

The TobiasKulvik/web-design-skills repository currently has no GitHub licence declaration. Its URL is retained as a reference only; its files are not copied here.

## Recommended workflow for a website task

1. Start with `.agents/skills/premium-web-design-workflow/SKILL.md`.
2. Load only the relevant existing local skills from `.agents/skills/`.
3. Choose one visual direction and define design tokens before building.
4. Use source links above to research a specific capability; do not install every package by default.
5. Implement against the project's actual framework and component system.
6. Verify accessibility, responsive behaviour, performance and key flows with the existing toolchain.
7. Record any newly installed upstream skill in `skills-lock.json` only after its full files are present locally and the source commit is pinned.
