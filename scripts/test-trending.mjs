/* Tests for the pure helpers in trending.mjs. No network. Run: npm test */
import {
  todayISO,
  yesterdayISO,
  buildQuery,
  repoRow,
  section,
  buildDailyMarkdown,
  updateReadme,
} from "./trending.mjs";

let passed = 0;
let failed = 0;
function check(label, cond, detail = "") {
  if (cond) {
    passed++;
    console.log(`  PASS ${label}`);
  } else {
    failed++;
    console.log(`  FAIL ${label} ${detail}`);
  }
}

const fixed = new Date("2026-12-02T10:00:00Z");
check("todayISO", todayISO(fixed) === "2026-12-02", todayISO(fixed));
check("yesterdayISO", yesterdayISO(fixed) === "2026-12-01", yesterdayISO(fixed));
check(
  "buildQuery with language",
  buildQuery({ language: "Python", since: "2026-12-01" }) === "created:>=2026-12-01 language:Python",
);
check(
  "buildQuery without language",
  buildQuery({ since: "2026-12-01" }) === "created:>=2026-12-01",
);

const repo = {
  full_name: "octocat/Hello-World",
  html_url: "https://github.com/octocat/Hello-World",
  description: "My first | repo\nwith a newline",
  language: "Python",
  stars: 42,
};
const row = repoRow(repo);
check("repoRow escapes pipes and newlines", row.includes("My first \\| repo with a newline") && row.includes("⭐ 42"), row);

check("section with no repos", section("Empty", []).includes("_No new repositories found"));

const md = buildDailyMarkdown(
  "2026-12-02",
  [repo],
  [{ language: "Python", repos: [repo] }],
);
check("daily markdown has title + sections", md.includes("# Trending — 2026-12-02") && md.includes("Overall top 10") && md.includes("Top new Python repos"));

const readme = "# Title\n\n<!-- TRENDING:START -->\n## Today (old)\n\n_No data yet._\n\n<!-- TRENDING:END -->\n";
const updated = updateReadme(readme, "2026-12-02", [repo]);
check("updateReadme replaces block", updated.includes("## Today (2026-12-02)") && updated.includes("octocat/Hello-World") && !updated.includes("## Today (old)"), updated.slice(0, 200));
check("updateReadme appends when no markers", updateReadme("# Hi\n", "2026-12-02", [repo]).includes("<!-- TRENDING:START -->"));

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exit(1);
