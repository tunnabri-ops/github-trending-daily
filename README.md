# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-17)

1. [SirilLM/siri-llm](https://github.com/SirilLM/siri-llm) — ⭐ 814 (JavaScript)
2. [naklecha/caramel-2](https://github.com/naklecha/caramel-2) — ⭐ 528 (Python)
3. [TiElixir/blender-anything](https://github.com/TiElixir/blender-anything) — ⭐ 367 (Python)
4. [xzx34/PaperDraw](https://github.com/xzx34/PaperDraw) — ⭐ 288 (Python)
5. [Send-from-my-Claude/AI-book](https://github.com/Send-from-my-Claude/AI-book) — ⭐ 279
6. [huizhi-ai/AI-IAM](https://github.com/huizhi-ai/AI-IAM) — ⭐ 237 (Java)
7. [wesbos/freshbos](https://github.com/wesbos/freshbos) — ⭐ 189 (TypeScript)
8. [feralsharkprovide/Lossless-Scaling-Desktop](https://github.com/feralsharkprovide/Lossless-Scaling-Desktop) — ⭐ 171 (HTML)
9. [DanielOu1208/stardive](https://github.com/DanielOu1208/stardive) — ⭐ 166 (Swift)
10. [voyager-so/physika](https://github.com/voyager-so/physika) — ⭐ 154 (Python)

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
