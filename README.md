# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2027-01-02)

1. [Momentumicompact/Lossless-Scaling-Desktop](https://github.com/Momentumicompact/Lossless-Scaling-Desktop) — ⭐ 1150 (HTML)
2. [achimala/superdream](https://github.com/achimala/superdream) — ⭐ 1023 (Swift)
3. [koalabrezo/ValEngine](https://github.com/koalabrezo/ValEngine) — ⭐ 1019 (C++)
4. [anomalyco/blood-sound](https://github.com/anomalyco/blood-sound) — ⭐ 411 (C)
5. [7shdcd77cb-ship-it/awesome-free-ai-apis](https://github.com/7shdcd77cb-ship-it/awesome-free-ai-apis) — ⭐ 383 (Python)
6. [Khizarshah01/cloche](https://github.com/Khizarshah01/cloche) — ⭐ 354 (Swift)
7. [hyp3rclaw/crayon-humans](https://github.com/hyp3rclaw/crayon-humans) — ⭐ 310 (JavaScript)
8. [wenfengwang/paddock](https://github.com/wenfengwang/paddock) — ⭐ 227 (Go)
9. [marinaeconomiccollar/R0b-r-n-cheat](https://github.com/marinaeconomiccollar/R0b-r-n-cheat) — ⭐ 195
10. [poteto/grok-5-aaa-experiments](https://github.com/poteto/grok-5-aaa-experiments) — ⭐ 195 (JavaScript)

<!-- TRENDING:END -->

## How it works

Every morning a workflow runs [`scripts/trending.mjs`](scripts/trending.mjs), which asks GitHub's public Search API for the most-starred repositories created in the last 24 hours — overall (top 10) and per language (JavaScript, Python, TypeScript, Go, Rust, top 3 each). It writes the report to `data/YYYY-MM-DD.md` and refreshes the "Today" section above. If nothing changed, nothing is committed.

The workflow commits as the account owner (`tunnabri-ops`), so each daily update counts as their contribution.

## Archive

One file per day under [`data/`](data/) — the full list, with stars, language, and description. Browse back through any day.

## Honest limits

- GitHub has **no official trending API**, so "trending" here means *most-starred new repos* from the Search API — not the same list as github.com/trending, which also weighs stars gained by older repos.
- Unauthenticated Search API allows 10 requests/minute; this script makes 6, spaced 7 seconds apart.
- Dates are in UTC; the daily run is 02:00 UTC (08:00 Dhaka).
- A content filter excludes NSFW repositories (name/description match) from every list, so the front page stays shareable; the filter fetches a few extra candidates so each list still fills up.

## Run it yourself

```bash
node scripts/trending.mjs   # writes data/<today>.md, updates README
npm test                    # unit tests for the pure helpers (no network)
```

Node 18+ is all you need — no dependencies.

## License

MIT — see [LICENSE](LICENSE).
