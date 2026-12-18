# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-18)

1. [jd-opensource/AnyDive](https://github.com/jd-opensource/AnyDive) — ⭐ 506 (JavaScript)
2. [arkanapatrick/AI-Waifu-Generator](https://github.com/arkanapatrick/AI-Waifu-Generator) — ⭐ 502 (Python)
3. [anbianpatrick/AI-Manga-Girl-Generator](https://github.com/anbianpatrick/AI-Manga-Girl-Generator) — ⭐ 495 (Python)
4. [51bodila/101-percent-of-astra-6.3](https://github.com/51bodila/101-percent-of-astra-6.3) — ⭐ 457 (PowerShell)
5. [challmy/Sharkode](https://github.com/challmy/Sharkode) — ⭐ 353 (Go)
6. [web-casa/divemakeup](https://github.com/web-casa/divemakeup) — ⭐ 267 (Go)
7. [Borix-FX-Download/.github](https://github.com/Borix-FX-Download/.github) — ⭐ 196
8. [jonathanmuller/NoModem](https://github.com/jonathanmuller/NoModem) — ⭐ 190 (C)
9. [ozgurdesign/irogasane](https://github.com/ozgurdesign/irogasane) — ⭐ 177
10. [wy51ai/weduboard](https://github.com/wy51ai/weduboard) — ⭐ 169 (TypeScript)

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
