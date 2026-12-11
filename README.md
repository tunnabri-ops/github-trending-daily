# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-11)

1. [RitOnchain/awesome-free-ai-apis](https://github.com/RitOnchain/awesome-free-ai-apis) — ⭐ 1722 (Python)
2. [anomalyco/tear](https://github.com/anomalyco/tear) — ⭐ 1408 (TypeScript)
3. [ampdonortrolley/antimicrox-Enhanced](https://github.com/ampdonortrolley/antimicrox-Enhanced) — ⭐ 477
4. [Archmorattle/ExplorerPatcher-Enhanced](https://github.com/Archmorattle/ExplorerPatcher-Enhanced) — ⭐ 476
5. [ActivistHide/BorderlessGaming-Enhanced](https://github.com/ActivistHide/BorderlessGaming-Enhanced) — ⭐ 475
6. [AmberVendorRuminate/btcrecover-Enhanced](https://github.com/AmberVendorRuminate/btcrecover-Enhanced) — ⭐ 474
7. [Archivelyafill/ludusavi-Enhanced](https://github.com/Archivelyafill/ludusavi-Enhanced) — ⭐ 472
8. [AdmiralForum50/QuickLook-Enhanced](https://github.com/AdmiralForum50/QuickLook-Enhanced) — ⭐ 471
9. [agentassistantrouter/r2modman-Enhanced](https://github.com/agentassistantrouter/r2modman-Enhanced) — ⭐ 470
10. [AreaScreenSteal/Optimizer-Enhanced](https://github.com/AreaScreenSteal/Optimizer-Enhanced) — ⭐ 468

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
