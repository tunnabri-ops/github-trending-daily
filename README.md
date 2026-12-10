# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-10)

1. [tiann/iDroid](https://github.com/tiann/iDroid) — ⭐ 1731 (C++)
2. [BladesmithNote/DolphinPro](https://github.com/BladesmithNote/DolphinPro) — ⭐ 595
3. [fiendpelicanmarch/OllamaDesktop](https://github.com/fiendpelicanmarch/OllamaDesktop) — ⭐ 592
4. [RapidMartinRenew/XMRigEnhanced](https://github.com/RapidMartinRenew/XMRigEnhanced) — ⭐ 589
5. [RollerWarehouse/YuzuEnhanced](https://github.com/RollerWarehouse/YuzuEnhanced) — ⭐ 588
6. [swarmbaserecord93/FreqtradeEnhanced](https://github.com/swarmbaserecord93/FreqtradeEnhanced) — ⭐ 587
7. [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) — ⭐ 512 (TypeScript)
8. [facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain) — ⭐ 416 (Jupyter Notebook)
9. [FaceOnLive/Face-Recognition-SDK-ReactNative](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative) — ⭐ 258 (TypeScript)
10. [FaceOnLive/Face-Liveness-Detection-SDK-Windows](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Windows) — ⭐ 258 (Python)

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
