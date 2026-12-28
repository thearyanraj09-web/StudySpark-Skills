import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsRoot = path.join(root, ".agents", "skills");
const registryPath = path.join(root, "docs", "web-design-skill-sources.json");

async function findSkillFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const found = [];

  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await findSkillFiles(fullPath)));
    } else if (entry.isFile() && entry.name === "SKILL.md") {
      found.push(fullPath);
    }
  }

  return found;
}

function parseFrontmatter(markdown) {
  if (!markdown.startsWith("---\n")) return null;
  const end = markdown.indexOf("\n---", 4);
  if (end < 0) return null;
  return markdown.slice(4, end);
}

const errors = [];
const skillFiles = await findSkillFiles(skillsRoot);
const names = new Map();

for (const file of skillFiles) {
  const relative = path.relative(root, file).split(path.sep).join("/");
  const markdown = await readFile(file, "utf8");
  const frontmatter = parseFrontmatter(markdown);

  if (!frontmatter) {
    errors.push(`${relative}: missing YAML frontmatter`);
    continue;
  }

  const nameMatch = frontmatter.match(/^name:\s*([^\r\n#]+)/m);
  const descriptionMatch = frontmatter.match(/^description:\s*(?:\S|$)/m);

  if (!nameMatch) {
    errors.push(`${relative}: missing required name field`);
    continue;
  }
  if (!descriptionMatch) {
    errors.push(`${relative}: missing required description field`);
    continue;
  }

  const name = nameMatch[1].trim().replace(/^['"]|['"]$/g, "");
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(name)) {
    errors.push(`${relative}: invalid skill name "${name}"`);
  }

  const previous = names.get(name);
  if (previous) {
    errors.push(`duplicate skill name "${name}": ${previous} and ${relative}`);
  } else {
    names.set(name, relative);
  }
}

let registry;
try {
  registry = JSON.parse(await readFile(registryPath, "utf8"));
} catch (error) {
  errors.push(`source registry is not valid JSON: ${error.message}`);
}

if (registry) {
  if (!Array.isArray(registry.sources)) {
    errors.push("source registry must contain a sources array");
  } else {
    if (registry.sources.length !== 21) {
      errors.push(`expected 21 registered upstream sources, found ${registry.sources.length}`);
    }
    const seen = new Set();
    for (const source of registry.sources) {
      if (!source.repository || !source.url) {
        errors.push("each source entry must include repository and url");
      }
      if (seen.has(source.repository)) {
        errors.push(`duplicate source repository: ${source.repository}`);
      }
      seen.add(source.repository);
    }
  }
}

if (errors.length) {
  console.error("Skill-pack validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Skill-pack validation passed: ${skillFiles.length} SKILL.md files, ${names.size} unique skill names, 21 upstream sources.`);
}
