---
name: web-design-foundations
description: Establish the design direction and quality baseline for a new website or a substantial UI redesign. Use for layout, typography, color, navigation, information architecture, responsive design, component systems, interactions, and premium visual polish.
---

# Web Design Foundations

Use this skill before implementation on a new website or a substantial redesign. It is an original project workflow, not a copy of any linked repository.

## 1. Understand the product

- Identify the audience, primary user goals, highest-frequency tasks, and business or learning outcomes.
- Map the information architecture before styling. Decide what belongs in global navigation, page navigation, contextual navigation, and the page itself.
- For an education product, keep subjects, lessons, practice, revision, progress, schedules, and the next recommended action easy to find.
- Preserve all working routes, permissions, authentication, data flows, and product behaviour.

## 2. Set one coherent visual direction

Define the visual concept before building components:
- A clear visual personality and one sentence explaining the direction.
- A restrained palette: background, surface, primary text, secondary text, border, brand accent, and semantic feedback colors.
- A deliberate type system with display, heading, body, and metadata roles.
- A spacing scale and responsive container widths.
- A small set of surface, border, radius, elevation, and focus treatments.
- An icon and illustration style that belongs to the same visual system.

Avoid template-like defaults. Do not add gradients, glass effects, oversized rounded cards, decorative blobs, or animation simply to make the page look busy. Every prominent visual choice must support the product or content.

## 3. Design the information hierarchy

- Give each page one dominant purpose and one primary action.
- Make the most important information visible early without forcing users to scan multiple competing panels.
- Group related content and use spacing, alignment, typography, and contrast to show relationships.
- Use cards only when the content is genuinely modular; use tables, lists, timelines, calendars, or editorial layouts when they fit the information better.
- Write meaningful headings and action labels. Avoid vague labels such as “Learn more” when a specific action can be named.

## 4. Build a reusable system

- Inspect existing components before creating new ones.
- Reuse tokens and primitives consistently across pages.
- Prefer semantic HTML and accessible native controls.
- Keep states complete: default, hover, focus, active, disabled, loading, empty, success, and error where relevant.
- Avoid one-off overrides that make later pages inconsistent.

## 5. Responsive and accessible by default

- Design small screens intentionally, not as compressed desktop layouts.
- Check narrow phones, common tablet widths, laptop layouts, and wide desktops.
- Prevent horizontal overflow and keep important actions reachable.
- Ensure keyboard navigation, visible focus, semantic headings and landmarks, accessible names, adequate contrast, and comfortable touch targets.
- Respect user zoom and `prefers-reduced-motion`.
- Do not convey status using color alone.

## 6. Motion and 3D

- Give every animation a purpose: feedback, orientation, hierarchy, continuity, or storytelling.
- Keep routine interactions quick and consistent. Use reduced-motion alternatives.
- Prefer CSS for simple state transitions. Use GSAP or Lottie only for choreography that benefits from a dedicated motion system.
- Use Three.js, React Three Fiber, and shader effects selectively. Lazy-load heavy scenes, cap pixel ratio, handle WebGL failure, and clean up resources.
- Never make a critical task depend on a decorative animation or WebGL scene.

## 7. Engineering and quality gates

- Follow the application's current framework and package manager.
- Avoid replacing dependencies or introducing a new component system without a concrete reason.
- Check loading performance, layout stability, runtime responsiveness, and image/font delivery.
- Test key journeys and common failure states in a real browser where tools are available.
- Run the repository's lint, typecheck, build, and relevant automated tests before shipping. Report checks that could not be run.

## Specialist skills

Use the local specialist skills as needed:
- Visual direction: `design-taste-frontend`, `frontend-design`, `ui-ux-pro-max`, `no-ai-design-slop`.
- React and Next.js: `vercel-react-best-practices`, `web-design-guidelines`.
- Accessibility and quality: `accessibility`, `best-practices`, `web-quality-audit`, `core-web-vitals`, `performance`, `seo`.
- Motion and visual media: `motion-ref`, `image-to-code`.
- Browser validation: `playwright-skill`.
- Backend: `supabase` and `supabase-postgres-best-practices` only when the application uses Supabase.

See `docs/WEB_DESIGN_SKILL_SOURCES.md` for the 21 upstream sources. A source link is not the same as an installed skill or an application dependency.
