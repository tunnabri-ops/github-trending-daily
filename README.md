# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-11)

1. [anomalyco/tear](https://github.com/anomalyco/tear) — ⭐ 836 (TypeScript)
2. [eltirera1986/tumblewick-sim](https://github.com/eltirera1986/tumblewick-sim) — ⭐ 583
3. [reutalmodil1979/clayvane-sculpt](https://github.com/reutalmodil1979/clayvane-sculpt) — ⭐ 579
4. [lipszuperna1977/quadloom-retopo](https://github.com/lipszuperna1977/quadloom-retopo) — ⭐ 577
5. [rehihyne1982/cowlick-hair](https://github.com/rehihyne1982/cowlick-hair) — ⭐ 576
6. [orkeveli1976/thicketry-scatter](https://github.com/orkeveli1976/thicketry-scatter) — ⭐ 575
7. [gnomisunpu1979/dollyard-camera](https://github.com/gnomisunpu1979/dollyard-camera) — ⭐ 570
8. [ampdonortrolley/antimicrox-Enhanced](https://github.com/ampdonortrolley/antimicrox-Enhanced) — ⭐ 477
9. [Archmorattle/ExplorerPatcher-Enhanced](https://github.com/Archmorattle/ExplorerPatcher-Enhanced) — ⭐ 476
10. [ActivistHide/BorderlessGaming-Enhanced](https://github.com/ActivistHide/BorderlessGaming-Enhanced) — ⭐ 475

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
