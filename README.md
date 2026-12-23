# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-23)

1. [RadianPenguinBewitch/CyberCAT-SimpleGUI-Afterglow](https://github.com/RadianPenguinBewitch/CyberCAT-SimpleGUI-Afterglow) — ⭐ 514
2. [RamCarrierHelix/Lumafly-Lantern](https://github.com/RamCarrierHelix/Lumafly-Lantern) — ⭐ 513
3. [Radianceunderspade/Converseen-Prism](https://github.com/Radianceunderspade/Converseen-Prism) — ⭐ 513
4. [Rayuifortress/Stardrop-Enhanced](https://github.com/Rayuifortress/Stardrop-Enhanced) — ⭐ 513
5. [RealmObelisk/AQUA-Studio](https://github.com/RealmObelisk/AQUA-Studio) — ⭐ 513
6. [RapidLordVestibule/SatisfactoryModManager-Foundry](https://github.com/RapidLordVestibule/SatisfactoryModManager-Foundry) — ⭐ 513
7. [SolicitorWall/Lossless-Scaling-Desktop](https://github.com/SolicitorWall/Lossless-Scaling-Desktop) — ⭐ 317 (HTML)
8. [taylorotwell/tables](https://github.com/taylorotwell/tables) — ⭐ 212 (Rust)
9. [khang99kl/ai-pentest](https://github.com/khang99kl/ai-pentest) — ⭐ 199 (Python)
10. [YILING0013/character-rig-craft](https://github.com/YILING0013/character-rig-craft) — ⭐ 178 (Python)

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
