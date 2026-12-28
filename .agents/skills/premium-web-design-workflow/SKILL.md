---
name: premium-web-design-workflow
description: Coordinate the project's frontend design, UI/UX, accessibility, performance, motion, 3D, component, and browser-testing skills. Use when creating or redesigning StudySpark pages, navigation, dashboards, landing pages, learning flows, or responsive interfaces.
---

# Premium Web Design Workflow

Use this skill as the entry point for substantial frontend design work. Start with `.agents/skills/web-design-foundations/SKILL.md` for the design process, then select only the specialist skills needed. The 21-source catalogue is in `docs/WEB_DESIGN_SKILL_SOURCES.md`.

## Operating rules

1. Inspect the actual project structure, framework, package manager, existing design tokens, routing, and current UI before proposing changes.
2. Preserve working product behaviour, routes, authentication, data flows, and accessibility semantics. Do not replace working features just to achieve a visual refresh.
3. Choose one coherent art direction for the task. Define palette, typography, spacing, surfaces, radii, shadows, icon style, and motion before building multiple pages.
4. Avoid generic template output: do not default to purple gradients, oversized rounded cards, decorative blobs, repetitive card grids, or animation without a user purpose.
5. Design information hierarchy around the user's task. For an education product, make learning progress, subjects, practice, revision, schedules, and next actions easy to discover without overwhelming the learner.
6. Build mobile-first and verify tablet and desktop layouts. Include keyboard navigation, visible focus, semantic landmarks, sufficient contrast, usable touch targets, empty/loading/error states, and reduced-motion behaviour.
7. Use animation only to clarify hierarchy, provide feedback, or create meaningful transitions. Prefer CSS for simple transitions; use GSAP or Lottie only when the interaction warrants it.
8. Use Three.js, React Three Fiber, or shader effects only when they materially improve the experience. Lazy-load 3D, provide a non-WebGL fallback, respect reduced motion, cap rendering cost, and clean up resources.
9. Prefer the project's existing component system. Add or use shadcn/ui only when it fits the current stack and design system; do not duplicate primitives unnecessarily.
10. Do not add every upstream skill or package to every task. Read only the local skill references needed for the current work. Treat the source catalogue as a discovery index, not as proof that every upstream skill is locally installed.
11. Before completion, run the available lint, typecheck, build, and browser tests. Use Playwright for critical journeys and responsive checks where the project environment supports it. Report any checks that could not be run.

## Skill selection

- Visual direction and redesign: start with `web-design-foundations`, then use the installed `design-taste-frontend` and `frontend-design` skills. Consult the UI UX Pro Max, Design Expert, Tobias Kulvik, Meng To, and b4Help sources when a more specific design system or visual treatment is needed.
- Layout, content and user journeys: consult the web design skills source, Liu Chiawei frontend/design skills, and the relevant local UI/UX or accessibility skills.
- Performance and quality: use the installed performance, core-web-vitals, web-quality-audit, accessibility, best-practices, and SEO skills as relevant.
- React and Next.js implementation: use the installed Vercel React best-practices and web-design-guidelines skills. Consult the upstream Vercel and Liu Chiawei sources for specialised patterns.
- Motion: use the installed `motion-ref` skill first. Treat LottieFiles motion design as an upstream reference until it is intentionally installed with its licence and required files; use GSAP only when complex choreography warrants a runtime dependency.
- 3D and shaders: consult the Liu Chiawei 3D skills and the Three.js, React Three Fiber, and Paper Shaders documentation. These are implementation libraries, not agent skills.
- Components: inspect the project's existing component system first. Use shadcn/ui selectively; the upstream shadcn skill is registered as a source, not bundled as an installed skill.
- Browser verification: use the installed Playwright skill for interaction, responsive, and regression checks.
- Backend: use Supabase skills only when the task touches the project's Supabase integration.

## Source and licence discipline

- The source catalogue records upstream repositories and their intended roles. Read each upstream licence and current installation instructions before copying or installing code. The TobiasKulvik/web-design-skills source currently declares no GitHub licence and must remain a link-only reference.
- Keep upstream files attributable; do not remove copyright or licence notices.
- Do not treat a GitHub repository being reachable as evidence that its skill is installed, compatible, or tested.
- Do not copy entire library repositories into the application. Install runtime libraries through the application's package manager and only when a feature requires them.
- Keep credentials, API keys, service-role keys, and private environment values out of source files and commits.
