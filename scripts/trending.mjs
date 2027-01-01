/* github-trending-daily — fetch the day's most-starred NEW repositories
 * from GitHub's public Search API and write a dated report.
 *
 * GitHub has no official trending API, so "trending" here honestly means:
 * most-starred repositories created in the last 24 hours. No token is
 * needed (unauthenticated Search API: 10 requests/minute; this script
 * makes 6, spaced 7 seconds apart).
 *
 * Usage: node scripts/trending.mjs   (writes data/<today>.md, updates README)
 */
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const LANGUAGES = ["JavaScript", "Python", "TypeScript", "Go", "Rust"];

/* Content filter: keep the public front page shareable. A repo is excluded
 * when its name or description matches one of these patterns (case-
 * insensitive). Checked in searchRepos and again when rendering, so an
 * NSFW repo can never reach data/*.md or the README "Today" list. */
export const NSFW_PATTERNS = [
  /nsfw/i,
  /uncensored/i,
  /\bporn\b/i,
  /\bhentai\b/i,
  /\berotic\b/i,
  /\badult\b/i,
  /\bxxx\b/i,
];

export function isNsfwRepo(r) {
  const text = `${r.full_name || ""} ${r.description || ""}`;
  return NSFW_PATTERNS.some((p) => p.test(text));
}

/* Drop NSFW repos and duplicates (same full_name, any casing), keeping
 * the first — highest-ranked — occurrence. Applied at fetch time and
 * again at render time, like the NSFW filter. */
export function cleanRepos(repos) {
  const seen = new Set();
  return (repos || []).filter((r) => {
    if (!r || isNsfwRepo(r)) return false;
    const key = String(r.full_name || "").toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/* Markdown link for a repo; brackets in the name are escaped so they
 * cannot break the link text. */
export function repoLink(r) {
  const name = String(r.full_name || "").replace(/([\[\]])/g, "\\$1");
  return `[${name}](${r.html_url})`;
}

const API = "https://api.github.com/search/repositories";
const HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "github-trending-daily",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function todayISO(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

export function yesterdayISO(now = new Date()) {
  return new Date(now.getTime() - 24 * 3600 * 1000).toISOString().slice(0, 10);
}

export function buildQuery({ language, since }) {
  const parts = [`created:>=${since}`];
  if (language) parts.push(`language:${language}`);
  return parts.join(" ");
}

export async function searchRepos(query, perPage = 5) {
  // Fetch a few extra: filtered-out NSFW repos are replaced so the
  // caller still gets up to perPage clean results.
  const url = `${API}?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${perPage + 5}`;
  const res = await fetch(url, { headers: HEADERS });
  if (res.status === 403) {
    const reset = res.headers.get("x-ratelimit-reset");
    throw new Error(
      `GitHub Search API rate limit (403). Resets at ${
        reset ? new Date(Number(reset) * 1000).toISOString() : "unknown"
      }.`,
    );
  }
  if (!res.ok) throw new Error(`GitHub Search API error: HTTP ${res.status}`);
  const data = await res.json();
  return cleanRepos(
    (data.items || []).map((r) => ({
      full_name: r.full_name,
      html_url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      created_at: r.created_at,
    })),
  ).slice(0, perPage);
}

const DESC_LIMIT = 120;

/* One-line, table-safe description. Whitespace (including newlines and
 * tabs) collapses to single spaces, pipes are escaped so the Markdown
 * table cannot break, and a cut description ends with an ellipsis
 * instead of stopping mid-word with no sign it was truncated. */
export function cleanDescription(description) {
  const text = String(description || "").replace(/\s+/g, " ").trim();
  const cut = text.length > DESC_LIMIT
    ? `${text.slice(0, DESC_LIMIT - 1).trimEnd()}…`
    : text;
  return cut.replace(/\|/g, "\\|");
}

export function repoRow(r) {
  return `| ${repoLink(r)} | ${r.language || "-"} | ⭐ ${r.stars} | ${cleanDescription(r.description)} |`;
}

export function section(title, repos) {
  if (!repos.length) return `## ${title}\n\n_No new repositories found in this window._\n`;
  const head =
    `## ${title}\n\n| Repository | Language | Stars | Description |\n|---|---|---|---|\n`;
  return head + repos.map(repoRow).join("\n") + "\n";
}

export function buildDailyMarkdown(date, globalTop, perLanguage) {
  const cleanTop = cleanRepos(globalTop);
  const cleanPerLanguage = perLanguage.map(({ language, repos }) => ({
    language,
    repos: cleanRepos(repos),
  }));
  let out =
    `# Trending — ${date} (UTC)\n\nMost-starred repositories created in the last 24 hours, from GitHub's public Search API. This is not github.com/trending — GitHub has no official trending API — so "trending" here means most-starred new repos.\n\n`;
  out += section("🌍 Overall top 10", cleanTop);
  for (const { language, repos } of cleanPerLanguage) {
    out += `\n${section(`Top new ${language} repos`, repos)}`;
  }
  out += `\n---\n\n_Generated by [github-trending-daily](https://github.com/tunnabri-ops/github-trending-daily)._\n`;
  return out;
}

export function updateReadme(readme, date, globalTop) {
  const rows = cleanRepos(globalTop)
    .slice(0, 10)
    .map(
      (r, i) =>
        `${i + 1}. ${repoLink(r)} — ⭐ ${r.stars}${
          r.language ? ` (${r.language})` : ""
        }`,
    )
    .join("\n");
  const block = `<!-- TRENDING:START -->\n## Today (${date})\n\n${rows || "_No data yet._"}\n\n<!-- TRENDING:END -->`;
  const re = /<!-- TRENDING:START -->[\s\S]*?<!-- TRENDING:END -->/;
  if (re.test(readme)) return readme.replace(re, block);
  return `${readme}\n\n${block}\n`;
}

export async function main() {
  const today = todayISO();
  const since = yesterdayISO();
  console.log(`Fetching trending for ${today} (created since ${since})...`);
  const globalTop = await searchRepos(buildQuery({ since }), 10);
  console.log(`  overall: ${globalTop.length} repos`);
  await sleep(7000);
  const perLanguage = [];
  for (const language of LANGUAGES) {
    const repos = await searchRepos(buildQuery({ language, since }), 3);
    console.log(`  ${language}: ${repos.length} repos`);
    perLanguage.push({ language, repos });
    await sleep(7000);
  }
  mkdirSync("data", { recursive: true });
  writeFileSync(`data/${today}.md`, buildDailyMarkdown(today, globalTop, perLanguage));
  const readme = readFileSync("README.md", "utf8");
  writeFileSync("README.md", updateReadme(readme, today, globalTop));
  console.log(`Wrote data/${today}.md and updated README.`);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main().catch((err) => {
    console.error(err.message || err);
    process.exit(1);
  });
}
