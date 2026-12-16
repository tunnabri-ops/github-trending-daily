# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-16)

1. [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) — ⭐ 13935 (Python)
2. [IdentityCop/car-negotiation-skill](https://github.com/IdentityCop/car-negotiation-skill) — ⭐ 555
3. [icodehq/icode-dive](https://github.com/icodehq/icode-dive) — ⭐ 489 (Go)
4. [geohot0199/JEPA](https://github.com/geohot0199/JEPA) — ⭐ 435 (Python)
5. [lymvista/DeskDive](https://github.com/lymvista/DeskDive) — ⭐ 274 (Rust)
6. [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive) — ⭐ 259 (Python)
7. [naklecha/caramel-2](https://github.com/naklecha/caramel-2) — ⭐ 254 (Python)
8. [RitOnchain/awesome-claude-certifications](https://github.com/RitOnchain/awesome-claude-certifications) — ⭐ 225 (Python)
9. [current/matter](https://github.com/current/matter) — ⭐ 216 (TypeScript)
10. [os6/nocamera](https://github.com/os6/nocamera) — ⭐ 209 (Swift)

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
