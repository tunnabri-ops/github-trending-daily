# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-26)

1. [anomalyco/bloodshot](https://github.com/anomalyco/bloodshot) — ⭐ 1039 (C)
2. [Symbolia-Assurance/hybrid-cls-v2](https://github.com/Symbolia-Assurance/hybrid-cls-v2) — ⭐ 972 (Python)
3. [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) — ⭐ 829 (JavaScript)
4. [truezardfadilah/gta6-vodka-port](https://github.com/truezardfadilah/gta6-vodka-port) — ⭐ 492
5. [brocketdesign/cat-cursor](https://github.com/brocketdesign/cat-cursor) — ⭐ 468 (Swift)
6. [Revealer-team/Terminus](https://github.com/Revealer-team/Terminus) — ⭐ 413 (Objective-C)
7. [rysana-os/ftlc](https://github.com/rysana-os/ftlc) — ⭐ 236 (C++)
8. [davynaut/mcp-compat](https://github.com/davynaut/mcp-compat) — ⭐ 182 (JavaScript)
9. [rammcodes/rust-studio](https://github.com/rammcodes/rust-studio) — ⭐ 182 (Rust)
10. [madewithcue/cuedesign](https://github.com/madewithcue/cuedesign) — ⭐ 156 (TypeScript)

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
