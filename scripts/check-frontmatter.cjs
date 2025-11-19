#!/usr/bin/env node
// Simple frontmatter validator for markdown files in app/content/blog
// Checks for required keys: title, date, author, image

const fs = require("fs");
const path = require("path");

const required = ["title", "date", "author", "image"];
const blogDir = path.join(__dirname, "..", "app", "content", "blog");

function getFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  const lines = m[1].split(/\n/);
  let currentKey = null;
  let inArray = false;
  for (let line of lines) {
    if (line.trim() === "") continue;
    if (/^\s*-\s+/.test(line) && inArray && currentKey) {
      fm[currentKey] = fm[currentKey] || [];
      fm[currentKey].push(line.replace(/^\s*-\s+/, "").trim());
    } else if (line.includes(":")) {
      const idx = line.indexOf(":");
      const key = line.slice(0, idx).trim();
      const value = line.slice(idx + 1).trim();
      currentKey = key;
      if (value === "") {
        inArray = true;
        fm[key] = [];
      } else {
        inArray = false;
        fm[key] = value.replace(/^"|"$/g, "");
      }
    }
  }
  return fm;
}

let failed = false;

if (!fs.existsSync(blogDir)) {
  console.log("No blog directory found at", blogDir);
  process.exit(0);
}

const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));

for (const file of files) {
  if (file.toLowerCase() === "readme.md") continue; // skip README files used for docs
  const p = path.join(blogDir, file);
  const text = fs.readFileSync(p, "utf8");
  const fm = getFrontmatter(text);
  if (!fm) {
    console.error(`${file}: missing frontmatter`);
    failed = true;
    continue;
  }
  for (const key of required) {
    if (!(key in fm) || fm[key] === "") {
      console.error(`${file}: missing required frontmatter key '${key}'`);
      failed = true;
    }
  }
}

if (failed) {
  console.error(
    "\nFrontmatter validation failed. Please fix the errors above."
  );
  process.exit(1);
}

console.log("Frontmatter validation passed for", files.length, "files.");
process.exit(0);
