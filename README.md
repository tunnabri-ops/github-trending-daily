# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-29)

1. [zhinea/tinydroid](https://github.com/zhinea/tinydroid) — ⭐ 1125 (C)
2. [NarYuki/Droidmony](https://github.com/NarYuki/Droidmony) — ⭐ 756 (Kotlin)
3. [farrashaykar/not-just-x](https://github.com/farrashaykar/not-just-x) — ⭐ 640 (JavaScript)
4. [SandAI-org/MAGI-2](https://github.com/SandAI-org/MAGI-2) — ⭐ 529 (Python)
5. [kathaleenprahm/Sentinel-edr-lite](https://github.com/kathaleenprahm/Sentinel-edr-lite) — ⭐ 400
6. [kathaleenprahm/Disk-sentinel-cli](https://github.com/kathaleenprahm/Disk-sentinel-cli) — ⭐ 400
7. [kathaleenprahm/Local-grammar-guard](https://github.com/kathaleenprahm/Local-grammar-guard) — ⭐ 395
8. [AlbionDevTeam/albion-security-disclosure](https://github.com/AlbionDevTeam/albion-security-disclosure) — ⭐ 338
9. [every-app/openhawk](https://github.com/every-app/openhawk) — ⭐ 331 (TypeScript)
10. [LayoutXML/Umber-Finch-check](https://github.com/LayoutXML/Umber-Finch-check) — ⭐ 257 (Python)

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
