# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-30)

1. [andrew-babo/gflow4ai](https://github.com/andrew-babo/gflow4ai) — ⭐ 2118 (TypeScript)
2. [constantterm/gln](https://github.com/constantterm/gln) — ⭐ 1883 (Lean)
3. [Hyori14/Test](https://github.com/Hyori14/Test) — ⭐ 716
4. [stlin256/paper-broadside](https://github.com/stlin256/paper-broadside) — ⭐ 411 (Python)
5. [s-kris/transfuse](https://github.com/s-kris/transfuse) — ⭐ 390 (Shell)
6. [mino-minomushi/NatuPy](https://github.com/mino-minomushi/NatuPy) — ⭐ 327 (Python)
7. [rileycx/better-microcopy](https://github.com/rileycx/better-microcopy) — ⭐ 309 (Python)
8. [R44VC0RP/bleed](https://github.com/R44VC0RP/bleed) — ⭐ 305
9. [elsyegvirre/TokenPulse](https://github.com/elsyegvirre/TokenPulse) — ⭐ 260
10. [elsyegvirre/ClipBrain](https://github.com/elsyegvirre/ClipBrain) — ⭐ 258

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
