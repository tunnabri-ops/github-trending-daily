# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-13)

1. [anomalyco/blood](https://github.com/anomalyco/blood) — ⭐ 1402
2. [hejingzhouai/geminidock](https://github.com/hejingzhouai/geminidock) — ⭐ 663 (Python)
3. [huami1314/Facet](https://github.com/huami1314/Facet) — ⭐ 618 (Swift)
4. [lovisdotio/cloud-lab](https://github.com/lovisdotio/cloud-lab) — ⭐ 388 (JavaScript)
5. [zhenbai123/GPT-code-video-skills](https://github.com/zhenbai123/GPT-code-video-skills) — ⭐ 378 (Python)
6. [Dgkncn/antigravity-breakarmor](https://github.com/Dgkncn/antigravity-breakarmor) — ⭐ 324 (Python)
7. [FONSmartChain/fsc-signet](https://github.com/FONSmartChain/fsc-signet) — ⭐ 253 (Elixir)
8. [xsser/agx](https://github.com/xsser/agx) — ⭐ 246 (Python)
9. [Exploit-Garbage/Plumb](https://github.com/Exploit-Garbage/Plumb) — ⭐ 218 (Python)
10. [Villageuepincers/GTA6-Vice-City-Port-Research](https://github.com/Villageuepincers/GTA6-Vice-City-Port-Research) — ⭐ 216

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
