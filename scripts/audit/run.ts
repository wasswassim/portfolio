// Read-only audit of the live website (every page of the sitemap, not only the blog).
//   npm run audit:site [-- --site https://wassimgatri.com] [--out <dir>] [--no-external]
//   npm run audit:site -- --lighthouse     speed, accessibility and browser errors on phones instead (needs Chrome)
// Default output: reports/audit/ (git-ignored). It only requests pages: no form is sent, nothing changes.
// Exit codes: 0 written (even with findings), 1 unexpected, 2 wrong --site, 3 site not reachable or nothing could be tested.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { ARTICLES } from "@/content/articles";
import { cell, decode, get, pool } from "../lib/web";
import { checkFacts, checkPage, checkSet, parsePage, resolve, type Finding, type Parsed, type Severity } from "./checks";

/**
 * Runs npm without a shell, so no argument can be read as a command. On a timeout the whole process
 * tree is stopped, or a hung Chrome would slow down the next measurement.
 */
function npm(args: string[], timeout: number): Promise<{ stdout: string; stderr: string }> {
  const cli = process.env.npm_execpath;
  if (!cli) return Promise.reject(new Error("start this script with npm run"));
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [cli, ...args], { windowsHide: true, detached: process.platform !== "win32" });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d: Buffer) => (stdout += d));
    child.stderr.on("data", (d: Buffer) => (stderr += d));
    const timer = setTimeout(() => {
      stderr += `\nstopped after ${timeout / 1000} seconds`;
      if (child.pid === undefined) return;
      if (process.platform === "win32") spawn("taskkill", ["/T", "/F", "/PID", String(child.pid)], { windowsHide: true });
      else process.kill(-child.pid, "SIGKILL");
    }, timeout);
    child.on("error", (err) => (clearTimeout(timer), fail(err)));
    child.on("close", () => (clearTimeout(timer), done({ stdout, stderr })));
  });
}

const LIGHTHOUSE = "lighthouse@13.9.1";
const ORDER: Severity[] = ["high", "medium", "low"];
/** Statuses that usually mean "no robots", not "broken" */
const BLOCKED = new Set([401, 403, 405, 406, 429, 451, 503, 999]);

export function render(title: string, facts: string[], findings: Finding[]): string {
  const out = [`# ${title}`, "", ...facts.map((f) => `- ${f}`), ""];
  for (const severity of ORDER) {
    const list = findings.filter((f) => f.severity === severity);
    out.push(`## ${severity[0].toUpperCase()}${severity.slice(1)} (${list.length})`, "");
    for (const check of new Set(list.map((f) => f.check))) {
      const group = list.filter((f) => f.check === check);
      out.push(`### ${check} (${group.length})`, "", ...group.map((f) => `- ${cell(f.page, 200)}: ${cell(f.detail, 300)}`), "");
    }
  }
  return out.join("\n");
}

async function crawl(site: string, external: boolean): Promise<{ facts: string[]; findings: Finding[] }> {
  const findings: Finding[] = [];
  const add = (severity: Severity, check: string, page: string, detail: string) => findings.push({ severity, check, page, detail });

  const sitemap = await get(`${site}/sitemap.xml`);
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1].trim()));
  if (sitemap.status !== 200 || urls.length === 0) {
    console.error(`${site}/sitemap.xml: ${sitemap.error ?? `HTTP ${sitemap.status}`}, ${urls.length} URLs`);
    process.exit(3);
  }
  const foreign = urls.find((u) => new URL(u).origin !== site);
  if (foreign) {
    console.error(`The sitemap of ${site} lists ${foreign}, so this would audit another site. Use --site ${new URL(foreign).origin}`);
    process.exit(2);
  }

  const pages = new Map<string, Parsed>();
  let slow = 0;
  await pool(urls, 6, async (url) => {
    const page = await get(url);
    if (page.status !== 200) return add("high", "page-error", url, `In the sitemap but answers ${page.error ?? page.status}`);
    if (page.finalUrl !== url) add("medium", "redirect", url, `In the sitemap but redirects to ${page.finalUrl}`);
    if (page.ms > 3000) slow++;
    const parsed = parsePage(page.body);
    pages.set(url, parsed);
    findings.push(...checkPage(url, parsed, Buffer.byteLength(page.body)));
  });
  findings.push(...checkSet(pages, new Set(urls)));

  // Every link and file, with the first pages that use it
  const targets = new Map<string, { from: string[]; asset: boolean }>();
  const hashes: { from: string; url: string; hash: string }[] = [];
  const use = (from: string, href: string, asset: boolean) => {
    const r = resolve(href, from);
    if (!r) return;
    const t = targets.get(r.url) ?? { from: [], asset };
    if (!t.from.includes(from)) t.from.push(from);
    targets.set(r.url, t);
    if (!asset && r.hash) hashes.push({ from, ...r });
  };
  for (const [url, p] of pages) {
    p.links.forEach((l) => use(url, l, false));
    p.assets.forEach((a) => use(url, a, true));
  }
  const where = (from: string[]) => from[0] + (from.length > 1 ? ` (and ${from.length - 1} more)` : "");
  const origin = new URL(site).origin;
  const unseen = [...targets].filter(([url]) => !pages.has(url));
  const own = unseen.filter(([url]) => new URL(url).origin === origin);
  const outside = external ? unseen.filter(([url]) => new URL(url).origin !== origin) : [];

  let blocked = 0;
  await Promise.all([
    pool(own, 6, async ([url, t]) => {
      const page = await get(url, { method: t.asset ? "HEAD" : "GET" });
      if (page.status !== 200) return add("high", t.asset ? "missing-file" : "broken-link", where(t.from), `${url} answers ${page.error ?? page.status}`);
      if (!t.asset && page.type.includes("html")) {
        const parsed = parsePage(page.body);
        if (parsed.redirect) add("low", "link-to-old-url", where(t.from), `${url} only forwards to another page`);
        else pages.set(url, parsed);
      }
    }),
    pool(outside, 10, async ([url, t]) => {
      let page = await get(url, { method: "HEAD", timeout: 10_000 });
      // Some servers refuse or mishandle HEAD, so anything but a success is asked again with GET
      if (page.status === 0 || page.status >= 400) page = await get(url, { timeout: 12_000 });
      if (page.status >= 200 && page.status < 400) {
        // A removed page often forwards to the home page instead of answering 404
        const home = (u: string) => /^\/([a-z]{2}\/?)?$/i.test(new URL(u).pathname) && !new URL(u).search;
        if (home(page.finalUrl) && !home(url)) add("low", "external-link-to-home", where(t.from), `${url} now ends on the home page ${page.finalUrl}`);
        return;
      }
      if (BLOCKED.has(page.status)) {
        blocked++;
        return add("low", "external-link-refused", where(t.from), `${url} refuses automated checks (${page.status}), open it in a browser`);
      }
      const gone = page.status === 404 || page.status === 410 || page.error === "ENOTFOUND";
      add(gone ? "medium" : "low", gone ? "broken-external-link" : "external-link-unclear", where(t.from), `${url} answers ${page.error ?? page.status}`);
    }),
  ]);

  const badHash = new Set<string>();
  for (const { from, url, hash } of hashes) {
    const target = pages.get(url);
    const key = `${url}#${hash}`;
    if (!target || target.ids.has(hash) || badHash.has(key)) continue;
    badHash.add(key);
    add("medium", "broken-anchor", from, `${key}: no section with that id`);
  }

  findings.push(...checkFacts([...ARTICLES], new Date()));

  let audit = "no known problem in the packages the site ships";
  try {
    const { stdout } = await npm(["audit", "--omit=dev", "--json"], 60_000);
    const list = Object.values((JSON.parse(stdout) as { vulnerabilities: Record<string, { name: string; severity: string; fixAvailable: unknown }> }).vulnerabilities);
    for (const v of list) {
      const severity: Severity = v.severity === "critical" || v.severity === "high" ? "high" : v.severity === "moderate" ? "medium" : "low";
      add(severity, "package-security", v.name, `${v.severity} advisory, ${v.fixAvailable ? "a fix is available" : "no fix yet"}`);
    }
    if (list.length) audit = `${list.length} package(s) with security advisories`;
  } catch {
    audit = "npm audit could not run";
    add("medium", "package-security", "npm audit", "Could not run, so package advisories are unknown this time");
  }

  const forms = [...pages].filter(([, p]) => p.forms).length;
  return {
    findings,
    facts: [
      `${urls.length} pages in the sitemap, ${pages.size} pages read, ${own.length} other internal URLs and files checked`,
      external ? `${outside.length} outside links checked, ${blocked} refused automated checks (listed under low)` : "Outside links skipped",
      `${slow} page(s) took over 3 seconds to download`,
      `Packages: ${audit}`,
      `Forms on ${forms} page(s): test them by hand or in a browser, this script never sends one`,
    ],
  };
}

type LhReport = {
  categories: Record<string, { title: string; score: number | null }>;
  audits: Record<string, { title: string; score: number | null; displayValue?: string; details?: { items?: { description?: string }[] } }>;
  runtimeError?: { message: string };
};

async function lighthouse(site: string): Promise<{ facts: string[]; findings: Finding[] }> {
  const findings: Finding[] = [];
  const facts: string[] = [];
  const dir = mkdtempSync(join(tmpdir(), "audit-lh-"));
  const post = ARTICLES[0].translations.fr?.slug;
  const targets = ["/", "/en/blog/", ...(post ? [`/fr/blog/${post}/`] : [])].map((p) => site + p);
  // One at a time: parallel runs share the processor and make the speed scores wrong
  for (const [i, url] of targets.entries()) {
    const file = join(dir, `${i}.json`);
    // Chrome on Windows may fail to delete its temporary profile after the report is written, so the file decides
    const { stderr } = await npm(["exec", "--yes", "--", LIGHTHOUSE, url, "--quiet", "--output=json", `--output-path=${file}`, "--only-categories=performance,accessibility,best-practices", "--chrome-flags=--headless=new"], 90_000);
    let r: LhReport;
    try {
      r = JSON.parse(readFileSync(file, "utf8")) as LhReport;
    } catch {
      findings.push({ severity: "medium", check: "lighthouse", page: url, detail: `Could not test this page: ${stderr.trim().slice(-250) || "no error text"}` });
      continue;
    }
    const pct = (s: number | null) => (s === null ? "n/a" : String(Math.round(s * 100)));
    facts.push(`${url}: ${Object.values(r.categories).map((c) => `${c.title} ${pct(c.score)}`).join(", ")}, main content after ${r.audits["largest-contentful-paint"]?.displayValue ?? "n/a"}`);
    if (r.runtimeError) findings.push({ severity: "medium", check: "lighthouse", page: url, detail: r.runtimeError.message });
    for (const [id, c] of Object.entries(r.categories)) {
      if (c.score !== null && c.score < 0.9) findings.push({ severity: c.score < 0.5 ? "high" : "medium", check: id, page: url, detail: `Score ${pct(c.score)} of 100` });
    }
    const failed = Object.entries(r.audits).filter(([id, a]) => a.score === 0 && !["network-dependency-tree-insight"].includes(id));
    for (const [id, a] of failed) {
      const errors = id === "errors-in-console" ? (a.details?.items ?? []).map((x) => x.description ?? "").filter(Boolean).slice(0, 3).join(" / ") : "";
      findings.push({ severity: id === "errors-in-console" ? "medium" : "low", check: id, page: url, detail: `${a.title}${errors ? `: ${errors}` : a.displayValue ? `: ${a.displayValue}` : ""}` });
    }
  }
  if (facts.length === 0) process.exitCode = 3;
  return { facts, findings };
}

async function main() {
  const { values } = parseArgs({
    options: {
      site: { type: "string", default: "https://wassimgatri.com" },
      out: { type: "string", default: "reports/audit" },
      "no-external": { type: "boolean", default: false },
      lighthouse: { type: "boolean", default: false },
    },
  });
  const target = URL.canParse(values.site) ? new URL(values.site) : null;
  if (!target || !/^https?:$/.test(target.protocol) || !/^[a-z0-9.-]+$/i.test(target.hostname)) {
    console.error("--site must be a web address such as https://wassimgatri.com");
    process.exit(2);
  }
  const site = target.origin;
  const { facts, findings } = values.lighthouse ? await lighthouse(site) : await crawl(site, !values["no-external"]);
  findings.sort((a, b) => ORDER.indexOf(a.severity) - ORDER.indexOf(b.severity) || a.check.localeCompare(b.check) || a.page.localeCompare(b.page));
  const date = new Date().toISOString().slice(0, 10);
  mkdirSync(values.out, { recursive: true });
  const base = join(values.out, `${values.lighthouse ? "lighthouse" : "audit"}-${date}`);
  writeFileSync(`${base}.json`, JSON.stringify({ date, site, facts, findings }, null, 2) + "\n");
  writeFileSync(`${base}.md`, render(`${values.lighthouse ? "Speed and accessibility" : "Site audit"}, ${date}`, facts, findings));
  facts.forEach((f) => console.log(f));
  console.log(ORDER.map((s) => `${findings.filter((f) => f.severity === s).length} ${s}`).join(", "));
  console.log(`Wrote ${base}.md and ${base}.json`);
}

if (process.argv[1] && /audit[\\/]run\.ts$/.test(process.argv[1])) {
  main().catch((err: unknown) => {
    console.error(`Unexpected error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  });
}
