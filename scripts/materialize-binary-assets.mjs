#!/usr/bin/env node
/**
 * Writes binary brand assets that are stored in git as base64 text
 * (scripts/assets/*.b64) to their place under public/ before dev/build.
 *
 * Why: this branch was prepared through a text-only GitHub API, which cannot
 * commit binary files. Once someone commits the real public/og.jpg from a
 * normal checkout, this script and scripts/assets/ can be deleted and the
 * build scripts in package.json reverted.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "scripts/assets");
const targets = {
  "og.jpg.b64": "public/og.jpg",
  "apple-touch-icon.png.b64": "public/apple-touch-icon.png",
};

for (const file of readdirSync(srcDir)) {
  const target = targets[file];
  if (!target) continue;
  const bytes = Buffer.from(readFileSync(join(srcDir, file), "utf8").trim(), "base64");
  const out = join(root, target);
  if (existsSync(out) && readFileSync(out).equals(bytes)) continue;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, bytes);
  console.log(`[assets] wrote ${target} (${bytes.length} bytes)`);
}
