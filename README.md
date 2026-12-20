# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-20)

1. [the-shop/mitnc](https://github.com/the-shop/mitnc) — ⭐ 4706
2. [khanhduytran0/3uFPSync](https://github.com/khanhduytran0/3uFPSync) — ⭐ 772 (Python)
3. [Dreamulworship/Lossless-Scaling-2026](https://github.com/Dreamulworship/Lossless-Scaling-2026) — ⭐ 488 (HTML)
4. [RitOnchain/opentick](https://github.com/RitOnchain/opentick) — ⭐ 373 (HTML)
5. [GTA-6-PC-Port-Reverse/.github](https://github.com/GTA-6-PC-Port-Reverse/.github) — ⭐ 364
6. [soci-art/3uFPSync-iOS](https://github.com/soci-art/3uFPSync-iOS) — ⭐ 234 (Swift)
7. [rafaelvieiradelima/poseidons-kiss](https://github.com/rafaelvieiradelima/poseidons-kiss) — ⭐ 207 (JavaScript)
8. [3merillon/mote](https://github.com/3merillon/mote) — ⭐ 178 (TypeScript)
9. [GudevPatrik/BarkLM](https://github.com/GudevPatrik/BarkLM) — ⭐ 166 (Jupyter Notebook)
10. [Lost-Ark-LOA-Logs/.github](https://github.com/Lost-Ark-LOA-Logs/.github) — ⭐ 150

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
