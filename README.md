# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-22)

1. [21ar/open-ui](https://github.com/21ar/open-ui) — ⭐ 800 (Swift)
2. [whstudio123/ChipCell](https://github.com/whstudio123/ChipCell) — ⭐ 785 (C)
3. [Destroyerterbarn/PClabs](https://github.com/Destroyerterbarn/PClabs) — ⭐ 273 (Perl)
4. [ktiays/UiUi](https://github.com/ktiays/UiUi) — ⭐ 260 (C++)
5. [madriztra/Madify](https://github.com/madriztra/Madify) — ⭐ 241
6. [adhikary97/RingScope](https://github.com/adhikary97/RingScope) — ⭐ 235 (Swift)
7. [yaojingang/AIChat](https://github.com/yaojingang/AIChat) — ⭐ 230 (TypeScript)
8. [SaveRift/ViceExchange](https://github.com/SaveRift/ViceExchange) — ⭐ 227 (JavaScript)
9. [taehnkim/webxtract](https://github.com/taehnkim/webxtract) — ⭐ 220 (JavaScript)
10. [CircuitClerk/kmslabs](https://github.com/CircuitClerk/kmslabs) — ⭐ 186 (Dart)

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
