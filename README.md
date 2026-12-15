# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-15)

1. [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) — ⭐ 5761 (Python)
2. [saadkamal/opensky](https://github.com/saadkamal/opensky) — ⭐ 777 (JavaScript)
3. [ds-kimi/keytremor](https://github.com/ds-kimi/keytremor) — ⭐ 477 (Python)
4. [vanwayplus/open_solved_jepa](https://github.com/vanwayplus/open_solved_jepa) — ⭐ 469 (Python)
5. [IdentityCop/car-negotiation-skill](https://github.com/IdentityCop/car-negotiation-skill) — ⭐ 441
6. [RitOnchain/awesome-free-fable](https://github.com/RitOnchain/awesome-free-fable) — ⭐ 407 (Python)
7. [icodehq/icode-dive](https://github.com/icodehq/icode-dive) — ⭐ 320 (Go)
8. [joranemla/hotd0g-files](https://github.com/joranemla/hotd0g-files) — ⭐ 313 (Objective-C)
9. [BraDeep-AI/AI-HotStuff](https://github.com/BraDeep-AI/AI-HotStuff) — ⭐ 282
10. [budongdaimadejilao/BandPilot](https://github.com/budongdaimadejilao/BandPilot) — ⭐ 280 (Kotlin)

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
