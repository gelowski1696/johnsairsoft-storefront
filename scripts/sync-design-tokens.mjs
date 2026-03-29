import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const repoDir = path.resolve(rootDir, "..");
const tokensPath = path.join(repoDir, "design", "tokens.json");
const outputPath = path.join(repoDir, "app", "theme.css");

const tokens = JSON.parse(await readFile(tokensPath, "utf8"));

function flatten(prefix, value, target) {
  if (typeof value === "string") {
    target[`--${prefix}`] = value;
    return;
  }

  for (const [key, nestedValue] of Object.entries(value)) {
    flatten(`${prefix}-${key}`, nestedValue, target);
  }
}

const variables = {};

for (const [section, value] of Object.entries(tokens)) {
  flatten(section, value, variables);
}

const cssLines = [
  "/* Generated from design/tokens.json. Run npm run tokens:sync to refresh. */",
  ":root {",
  ...Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`),
  "}"
];

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${cssLines.join("\n")}\n`, "utf8");
