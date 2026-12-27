# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-27)

1. [ThornMinister31/Lossless-Scaling-Desktop](https://github.com/ThornMinister31/Lossless-Scaling-Desktop) — ⭐ 1627 (HTML)
2. [everettjf/PocketNT](https://github.com/everettjf/PocketNT) — ⭐ 821 (C++)
3. [ashhart/HKV](https://github.com/ashhart/HKV) — ⭐ 499 (Python)
4. [andrewtdiz/anime-pilot](https://github.com/andrewtdiz/anime-pilot) — ⭐ 393 (TypeScript)
5. [meliatikah9/puubg](https://github.com/meliatikah9/puubg) — ⭐ 358 (CSS)
6. [RysanaOS/FTLC](https://github.com/RysanaOS/FTLC) — ⭐ 350 (JavaScript)
7. [Ping-2o/lara-f2](https://github.com/Ping-2o/lara-f2) — ⭐ 197 (Objective-C)
8. [PerspectiveParakeet/GTA-6-VODKA](https://github.com/PerspectiveParakeet/GTA-6-VODKA) — ⭐ 183
9. [SSS-Sunshine/QwenDive](https://github.com/SSS-Sunshine/QwenDive) — ⭐ 180 (Python)
10. [traefik49/rustcht](https://github.com/traefik49/rustcht) — ⭐ 177 (CSS)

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
