# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-28)

1. [AlbionDevTeam/albion-security-disclosure](https://github.com/AlbionDevTeam/albion-security-disclosure) — ⭐ 338
2. [EddizEge/nobody](https://github.com/EddizEge/nobody) — ⭐ 318 (TypeScript)
3. [ashhart/Orbit](https://github.com/ashhart/Orbit) — ⭐ 307 (Swift)
4. [bazelairflow/marvelrivalscheat](https://github.com/bazelairflow/marvelrivalscheat) — ⭐ 292 (CSS)
5. [DoneitP1/DepBisect](https://github.com/DoneitP1/DepBisect) — ⭐ 254 (Python)
6. [SawellApp/Daily-H1B-Sponsorship-Positions-2027](https://github.com/SawellApp/Daily-H1B-Sponsorship-Positions-2027) — ⭐ 253
7. [deepopen-com/daacoo](https://github.com/deepopen-com/daacoo) — ⭐ 208 (TypeScript)
8. [aigamedev916/anime-body](https://github.com/aigamedev916/anime-body) — ⭐ 178 (Rust)
9. [Fortnite-ModMenu-Download/.github](https://github.com/Fortnite-ModMenu-Download/.github) — ⭐ 175
10. [CS2-Modmenu-Download/.github](https://github.com/CS2-Modmenu-Download/.github) — ⭐ 174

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
