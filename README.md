# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2027-01-01)

1. [destacalestari56/wan-motion-review](https://github.com/destacalestari56/wan-motion-review) — ⭐ 996
2. [indahcajames65/wan-video-cost-comparison](https://github.com/indahcajames65/wan-video-cost-comparison) — ⭐ 863 (HTML)
3. [DavidBellamy/claude-sift-beacon-evidence](https://github.com/DavidBellamy/claude-sift-beacon-evidence) — ⭐ 551
4. [yasirnoori/unslop-dashboard](https://github.com/yasirnoori/unslop-dashboard) — ⭐ 400 (CSS)
5. [KinGao294/voicedive](https://github.com/KinGao294/voicedive) — ⭐ 364 (Swift)
6. [ogentoai/bloodstat](https://github.com/ogentoai/bloodstat) — ⭐ 287 (JavaScript)
7. [di404/lvdou-tts](https://github.com/di404/lvdou-tts) — ⭐ 280 (Python)
8. [Clementine5555/GTA-6-PC](https://github.com/Clementine5555/GTA-6-PC) — ⭐ 227
9. [achimala/superdream](https://github.com/achimala/superdream) — ⭐ 216 (Swift)
10. [52Lxcloud/luci-theme-lxinwrt](https://github.com/52Lxcloud/luci-theme-lxinwrt) — ⭐ 213 (JavaScript)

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
