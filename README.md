# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-04)

1. [MiniMax-AI/MiniMax-M4](https://github.com/MiniMax-AI/MiniMax-M4) — ⭐ 460
2. [RX-003/g1-multiline-research](https://github.com/RX-003/g1-multiline-research) — ⭐ 437 (Shell)
3. [GTA-VI-Port-Download/.github](https://github.com/GTA-VI-Port-Download/.github) — ⭐ 400
4. [AvalancheTurkey/Claude-BugHunter-Lite](https://github.com/AvalancheTurkey/Claude-BugHunter-Lite) — ⭐ 211
5. [Spymcconnector/hyperframes-studio-plus](https://github.com/Spymcconnector/hyperframes-studio-plus) — ⭐ 211
6. [scarletdonorhovel/kiri-agent-extended](https://github.com/scarletdonorhovel/kiri-agent-extended) — ⭐ 211
7. [ForceCarpenterHearth/freellmapi-hub](https://github.com/ForceCarpenterHearth/freellmapi-hub) — ⭐ 211
8. [sunlegendtape/claude-mem-plus](https://github.com/sunlegendtape/claude-mem-plus) — ⭐ 211
9. [CityChampionBoutique/orca-community](https://github.com/CityChampionBoutique/orca-community) — ⭐ 211
10. [brickpigeonport/LocalSend-Connect](https://github.com/brickpigeonport/LocalSend-Connect) — ⭐ 211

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
