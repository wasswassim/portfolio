// Scaffold a new article from the template and register it.
//   npm run new-article -- <id> [category] [country]
//   id: lowercase letters, digits, hyphens (e.g. renting-a-flat-in-milan)
//   category (sets the topic, see src/content/articles/topics.ts; default daily-life):
//     Europe: documents | work | studies | language | daily-life | money
//     Crypto: bitcoin | solana | crypto-basics      AI: ai-coding | architecture | security
//   country: Europe posts only, an id from COUNTRIES in topics.ts (default italy)
// Add --root <dir> to run against another project copy (used for testing).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const rootFlag = args.indexOf("--root");
const root = rootFlag >= 0 ? resolve(args.splice(rootFlag, 2)[1]) : resolve(fileURLToPath(new URL("..", import.meta.url)));
const [id, category = "daily-life", country] = args;

const fail = (msg) => {
  console.error("error: " + msg);
  process.exit(1);
};

if (!id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  fail("give an id of lowercase letters, digits and hyphens, e.g. npm run new-article -- renting-a-flat-in-milan");
}

const articles = join(root, "src/content/articles");
// Categories and countries are read from topics.ts, so this list cannot drift from the site
const topicsText = readFileSync(join(articles, "topics.ts"), "utf8");
const topicCategories = [...topicsText.matchAll(/^\s{4}categories: \[([^\]]*)\]/gm)].map((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
const europe = topicCategories.find((c) => c.includes("studies")) ?? [];
const countries = [...topicsText.slice(topicsText.indexOf("export const COUNTRIES")).matchAll(/^\s{2}"?([a-z-]+)"?: \{\s*en:/gm)].map((m) => m[1]);
if (topicCategories.length === 0 || countries.length === 0) fail("could not read the topics from topics.ts");
if (!topicCategories.flat().includes(category)) fail("category must be one of: " + topicCategories.flat().join(", "));
if (country && !europe.includes(category)) fail("only posts of the Europe topic have a country");
if (country && !countries.includes(country)) fail("country must be one of: " + countries.join(", ") + " (add new ones to COUNTRIES in topics.ts)");
const target = join(articles, "data", id);
if (existsSync(target)) fail("src/content/articles/data/" + id + " already exists");

const camel = id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^[0-9]/, (c) => "a" + c);
const today = new Date().toISOString().slice(0, 10);

// 1) copy the template, adapting the import path, id, name, category and dates
mkdirSync(target, { recursive: true });
for (const file of readdirSync(join(articles, "_template"))) {
  let text = readFileSync(join(articles, "_template", file), "utf8");
  text = text.split('"../types"').join('"../../types"');
  if (file === "article.ts") {
    text = text
      .replace("articleTemplate", camel)
      .replace('id: "template-article"', 'id: "' + id + '"')
      .replace(/category: "[a-z-]+",.*/, 'category: "' + category + '",' + (country ? '\n  country: "' + country + '",' : ""))
      .replace(/publishedAt: "[0-9-]+"/, 'publishedAt: "' + today + '"')
      .replace(/updatedAt: "[0-9-]+"/, 'updatedAt: "' + today + '"');
  }
  writeFileSync(join(target, file), text);
}

// 2) register it in the article list
const indexPath = join(articles, "index.ts");
let index = readFileSync(indexPath, "utf8");
const importLine = 'import { ' + camel + ' } from "./data/' + id + '/article";';
const imports = [...index.matchAll(/^import .*from "\.\/data\/.*";$/gm)];
if (imports.length === 0) fail("could not find the article imports in index.ts; register the article by hand");
const last = imports[imports.length - 1];
index = index.slice(0, last.index + last[0].length) + "\n" + importLine + index.slice(last.index + last[0].length);
const listRe = /export const ARTICLES: readonly Article\[\] = \[([^\]]*)\];/;
const m = index.match(listRe);
if (!m) fail("could not find the ARTICLES list in index.ts; register the article by hand");
const entries = m[1].split(",").map((s) => s.trim()).filter(Boolean);
index = index.replace(listRe, "export const ARTICLES: readonly Article[] = [" + [...entries, camel].join(", ") + "];");
writeFileSync(indexPath, index);

console.log("Created src/content/articles/data/" + id + "/ (article.ts, en.ts, fr.ts, ar.ts) and registered it.");
console.log("Next: replace every TODO in the three language files, add pictures/videos between paragraphs,");
console.log("set lastVerified once the facts are checked, then run: npm run check:articles");
console.log("Part of a series? Append \"" + id + "\" to its articleIds in src/content/articles/series.ts.");
