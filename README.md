# StudySpark-Skills

A repository of reusable agent skills for OpenAI Codex and compatible coding agents.

## Repository layout

- `.agents/skills/<skill-name>/SKILL.md` — project-level skills.
- `skills-lock.json` — source repositories and pinned revisions for entries recorded in the lockfile.
- Individual skills may include nested modules, scripts, references, assets, and their own dependencies.

## Use with Codex

1. Clone this repository or open it as your project in a Codex-supported environment.
2. Ensure the repository-level `.agents/skills/` directory is present in the project workspace.
3. Start or refresh Codex in the repository.
4. Use `/skills` to inspect skills discovered by Codex.
5. Invoke a relevant skill by name, for example `$ui-ux-pro-max`.

Discovery and invocation depend on the Codex version and environment. A file being present does not by itself prove that Codex has discovered or successfully invoked it. Verify discovery in your own Codex session.

## Inventory

The repository contains 39 `SKILL.md` files:

- 24 direct skill folders under `.agents/skills/`.
- 15 nested Taste subskill manifests under `design-taste-frontend/subskills/`.

The nested Taste modules are supporting modules, not 15 additional direct folders under `.agents/skills/`.

The lockfile currently records 17 direct skill entries. Other installed folders are intentionally retained; their source provenance is not fully represented by the lockfile. Do not assume the lockfile is a complete inventory of every installed folder.

## Dependencies and tests

Skills may have their own runtime requirements. Read the relevant skill's `SKILL.md` and package manifests before installing dependencies. Do not install every skill's dependencies globally.

For the Playwright skill:

```bash
cd .agents/skills/playwright-skill
npm ci
npx playwright install chromium
npm test
```

Browser downloads are a separate setup step and may require network access and disk space. The unit tests do not require browser binaries.

## Safety and preservation

- Keep this skills repository separate from the StudySpark website repository.
- Do not commit API keys, passwords, access tokens, cookies, or personal credentials.
- Review skill instructions and scripts before running them; skills can execute local commands when invoked by an agent.
- Preserve existing skill folders unless there is a verified reason and explicit approval to remove them.
