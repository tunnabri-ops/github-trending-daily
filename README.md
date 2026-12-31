# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-31)

1. [DeadInternetStudios/wet-pixels](https://github.com/DeadInternetStudios/wet-pixels) — ⭐ 2985 (Python)
2. [Spynovastaple/Lossless-Scaling-Desktop](https://github.com/Spynovastaple/Lossless-Scaling-Desktop) — ⭐ 1154 (HTML)
3. [AffPapa/Kaban](https://github.com/AffPapa/Kaban) — ⭐ 927 (Swift)
4. [xraymemory/shrooms.md](https://github.com/xraymemory/shrooms.md) — ⭐ 781
5. [34306/jinsb](https://github.com/34306/jinsb) — ⭐ 609 (Assembly)
6. [luisMDev/game-mechanics-skill](https://github.com/luisMDev/game-mechanics-skill) — ⭐ 517
7. [shibten/SOLBE](https://github.com/shibten/SOLBE) — ⭐ 508 (Swift)
8. [toyxyz/Anime-Character-AI-Guide](https://github.com/toyxyz/Anime-Character-AI-Guide) — ⭐ 382 (HTML)
9. [Zefan-Cai/LastKV](https://github.com/Zefan-Cai/LastKV) — ⭐ 345 (Python)
10. [knottyapartme/gta6-pc-port-launcher](https://github.com/knottyapartme/gta6-pc-port-launcher) — ⭐ 272 (Rust)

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
