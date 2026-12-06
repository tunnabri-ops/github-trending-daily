# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-06)

1. [gamingwithhomie/larp](https://github.com/gamingwithhomie/larp) — ⭐ 2336 (HLSL)
2. [vercel-labs/tui](https://github.com/vercel-labs/tui) — ⭐ 357 (TypeScript)
3. [naziraseraezra/Gta6-port](https://github.com/naziraseraezra/Gta6-port) — ⭐ 320
4. [nazribenla/jastxmarket](https://github.com/nazribenla/jastxmarket) — ⭐ 203 (TypeScript)
5. [BilibiliSponsorBlock/plugin](https://github.com/BilibiliSponsorBlock/plugin) — ⭐ 189 (TypeScript)
6. [Oiltheexemplify/ai-crypto-signals](https://github.com/Oiltheexemplify/ai-crypto-signals) — ⭐ 180
7. [Onyxoacolander/ai-image-upscaler](https://github.com/Onyxoacolander/ai-image-upscaler) — ⭐ 179
8. [classinspectorseam/mt5-gold-scalper-ea](https://github.com/classinspectorseam/mt5-gold-scalper-ea) — ⭐ 178
9. [Naturalaireckon36/kaspa-gpu-miner](https://github.com/Naturalaireckon36/kaspa-gpu-miner) — ⭐ 178
10. [DiamondGrackle/crypto-arbitrage-scanner](https://github.com/DiamondGrackle/crypto-arbitrage-scanner) — ⭐ 177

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
