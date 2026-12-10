# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-10)

1. [tiann/iDroid](https://github.com/tiann/iDroid) — ⭐ 4165 (C++)
2. [51bodila/quant-trading-math](https://github.com/51bodila/quant-trading-math) — ⭐ 2479 (Python)
3. [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) — ⭐ 1410 (TypeScript)
4. [facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain) — ⭐ 1004 (Jupyter Notebook)
5. [maobao-ai/banana3-25d-parallax](https://github.com/maobao-ai/banana3-25d-parallax) — ⭐ 445 (Python)
6. [marselnenaj/tachyon](https://github.com/marselnenaj/tachyon) — ⭐ 324 (Rust)
7. [haskaomni/koma-rig](https://github.com/haskaomni/koma-rig) — ⭐ 319 (TypeScript)
8. [free-hwid-spoofer-2026/hwid-spoofer-cs2-dota2-rust-valorant-apexlegends-robrun-fortnite-warzone-callofduty-pubg](https://github.com/free-hwid-spoofer-2026/hwid-spoofer-cs2-dota2-rust-valorant-apexlegends-robrun-fortnite-warzone-callofduty-pubg) — ⭐ 293
9. [glycanprenac1987/dota-2-lanecall-overlay](https://github.com/glycanprenac1987/dota-2-lanecall-overlay) — ⭐ 288
10. [preswithddragom1987/league-of-legends-queuehawk-tracker](https://github.com/preswithddragom1987/league-of-legends-queuehawk-tracker) — ⭐ 288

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
