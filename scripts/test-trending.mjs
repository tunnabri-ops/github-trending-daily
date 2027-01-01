/* Tests for the pure helpers in trending.mjs. No network. Run: npm test */
import {
  todayISO,
  yesterdayISO,
  buildQuery,
  repoRow,
  section,
  buildDailyMarkdown,
  updateReadme,
  isNsfwRepo,
  cleanDescription,
  cleanRepos,
  repoLink,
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

check("cleanDescription collapses whitespace", cleanDescription("a\n\tb   c") === "a b c");
check("cleanDescription handles missing description", cleanDescription(null) === "" && cleanDescription(undefined) === "");
const longDesc = cleanDescription("word ".repeat(40).trim());
check("cleanDescription marks truncation with an ellipsis", longDesc.endsWith("…") && longDesc.length <= 120, longDesc);
check("cleanDescription leaves short text untouched", cleanDescription("Short and sweet.") === "Short and sweet.");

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

// NSFW filter — the two real repos that topped 2026-12-02 must be excluded,
// clean repos must pass, and rendering must drop them too.
const nsfw1 = {
  full_name: "paipiange/uncensored-nsfw-ai-zh",
  html_url: "https://github.com/paipiange/uncensored-nsfw-ai-zh",
  description: "NSFW AI image tools, 18+",
  language: "HTML",
  stars: 723,
};
const nsfw2 = {
  full_name: "aasejacobsen56168/papaya-nsfw-llm",
  html_url: "https://github.com/aasejacobsen56168/papaya-nsfw-llm",
  description: "Papaya 1.0 NSFW LLM API",
  language: null,
  stars: 154,
};
check("isNsfwRepo flags uncensored-nsfw repo", isNsfwRepo(nsfw1));
check("isNsfwRepo flags nsfw-llm repo", isNsfwRepo(nsfw2));
check("isNsfwRepo passes a clean repo", !isNsfwRepo(repo));
check(
  "buildDailyMarkdown drops NSFW repos",
  !buildDailyMarkdown("2026-12-02", [nsfw1, repo], []).includes("uncensored-nsfw-ai-zh"),
);
check(
  "updateReadme drops NSFW repos",
  !updateReadme(readme, "2026-12-02", [nsfw1, nsfw2, repo]).includes("nsfw"),
);

const dupe = { ...repo, full_name: "OctoCat/hello-world", stars: 1 };
check("cleanRepos drops duplicates regardless of casing", cleanRepos([repo, dupe]).length === 1);
check("cleanRepos keeps the first occurrence", cleanRepos([repo, dupe])[0].stars === 42);
check("cleanRepos drops NSFW and empty entries", cleanRepos([nsfw1, null, repo]).length === 1);
check("repoLink escapes brackets in the name",
  repoLink({ full_name: "a/b[c]", html_url: "https://github.com/a/b" }) === "[a/b\\[c\\]](https://github.com/a/b)");
check("updateReadme lists a duplicated repo once",
  !updateReadme(readme, "2026-12-02", [repo, dupe]).includes("\n2. "));

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exit(1);
