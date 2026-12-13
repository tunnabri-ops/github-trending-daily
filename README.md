# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-13)

1. [MeshInfiltratorGuide/Lossless-Scaling-2026](https://github.com/MeshInfiltratorGuide/Lossless-Scaling-2026) — ⭐ 1355 (HTML)
2. [anomalyco/blood](https://github.com/anomalyco/blood) — ⭐ 1150
3. [hejingzhouai/geminidock](https://github.com/hejingzhouai/geminidock) — ⭐ 484 (Python)
4. [huami1314/Facet](https://github.com/huami1314/Facet) — ⭐ 333 (Swift)
5. [Villageuepincers/GTA6-Vice-City-Port-Research](https://github.com/Villageuepincers/GTA6-Vice-City-Port-Research) — ⭐ 216
6. [UniteArrowChaos/GTA6-Vice-City-PC-Research](https://github.com/UniteArrowChaos/GTA6-Vice-City-PC-Research) — ⭐ 216
7. [WraithRegentBeam/GTA6-Vice-City-Windows-Research](https://github.com/WraithRegentBeam/GTA6-Vice-City-Windows-Research) — ⭐ 216
8. [YottaFlamingo/GTA6-Vice-City-Desktop-Research](https://github.com/YottaFlamingo/GTA6-Vice-City-Desktop-Research) — ⭐ 216
9. [Dgkncn/antigravity-breakarmor](https://github.com/Dgkncn/antigravity-breakarmor) — ⭐ 178 (Python)
10. [lovisdotio/cloud-lab](https://github.com/lovisdotio/cloud-lab) — ⭐ 153 (JavaScript)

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
