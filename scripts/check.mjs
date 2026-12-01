// Checks the docs content before it reaches docs.cipherphi.ch: every page in
// nav.json has exactly one Markdown file, every file is listed, each page
// starts with its title, and every link inside the docs leads to a listed page.
// The site runs the same rules when it builds, and refuses content that fails.
// Run it with: node scripts/check.mjs
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const errors = [];
const PATH = /^\/([a-z0-9-]+(\/[a-z0-9-]+)*)?$/;

const nav = JSON.parse(readFileSync(join(root, "nav.json"), "utf8"));
const listed = new Map();
for (const section of nav.sections ?? []) {
  if (!section.title) errors.push("A section in nav.json has no title.");
  for (const page of section.pages ?? []) {
    if (!PATH.test(page.path ?? "")) errors.push(`nav.json: "${page.path}" is not a valid path (lower case letters, digits and dashes).`);
    else if (listed.has(page.path)) errors.push(`nav.json: "${page.path}" is listed twice.`);
    if (!page.title) errors.push(`nav.json: "${page.path}" has no title.`);
    listed.set(page.path, page);
  }
}

const fileOf = (path) => {
  const candidates = path === "/" ? ["pages/index.md"] : [`pages${path}.md`, `pages${path}/index.md`];
  return candidates.filter((f) => existsSync(join(root, f)));
};

const used = new Set();
for (const path of listed.keys()) {
  const files = fileOf(path);
  if (files.length === 0) errors.push(`"${path}" is in nav.json but has no file. Add pages${path === "/" ? "/index" : path}.md.`);
  if (files.length > 1) errors.push(`"${path}" has 2 files: ${files.join(" and ")}. Keep one.`);
  for (const f of files) used.add(f);
}

const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
for (const abs of walk(join(root, "pages"))) {
  const file = relative(root, abs);
  if (!file.endsWith(".md")) {
    errors.push(`${file}: only .md files belong in pages/.`);
    continue;
  }
  if (!used.has(file)) errors.push(`${file} is not in nav.json, so no one can reach it.`);
  const text = readFileSync(abs, "utf8");
  if (!/^# \S/.test(text)) errors.push(`${file}: the first line must be the page title, starting with "# ".`);
  if (/<\/?[a-zA-Z][^>]*>/.test(text.replace(/`[^`]*`/g, ""))) errors.push(`${file}: HTML tags are not shown on the site. Use Markdown instead.`);
  for (const [, href] of text.matchAll(/\]\((\/[^)\s#]*)/g)) {
    const target = href.length > 1 ? href.replace(/\/$/, "") : href;
    if (!listed.has(target)) errors.push(`${file}: the link to "${href}" leads to no page in nav.json.`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${listed.size} pages, all listed and linked correctly.`);
