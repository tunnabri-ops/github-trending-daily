# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-25)

1. [yetone/alma](https://github.com/yetone/alma) — ⭐ 3084 (Go)
2. [farmerjiang/Cyber-Museum-Zihan-Meng](https://github.com/farmerjiang/Cyber-Museum-Zihan-Meng) — ⭐ 1336
3. [adaptyteam/paywall-expert](https://github.com/adaptyteam/paywall-expert) — ⭐ 1151 (Python)
4. [graphviceroymodify/Lossless-Scaling-Desktop](https://github.com/graphviceroymodify/Lossless-Scaling-Desktop) — ⭐ 497
5. [perfree/deskglaze](https://github.com/perfree/deskglaze) — ⭐ 318 (Rust)
6. [URBoRTEX/fartuk-resto](https://github.com/URBoRTEX/fartuk-resto) — ⭐ 302 (HTML)
7. [startvoyager/project-genesis](https://github.com/startvoyager/project-genesis) — ⭐ 284 (JavaScript)
8. [garycaogan/gary-hometown-3d](https://github.com/garycaogan/gary-hometown-3d) — ⭐ 272 (Python)
9. [aimrdy/dotta-experiments](https://github.com/aimrdy/dotta-experiments) — ⭐ 237 (JavaScript)
10. [fursonek/smooth](https://github.com/fursonek/smooth) — ⭐ 234 (Rust)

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
