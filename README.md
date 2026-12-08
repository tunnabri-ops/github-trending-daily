# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-08)

1. [liebridunin1973/meshmuse](https://github.com/liebridunin1973/meshmuse) — ⭐ 509
2. [sai2fast/zword](https://github.com/sai2fast/zword) — ⭐ 498 (Rust)
3. [peroroti1973/biomewright](https://github.com/peroroti1973/biomewright) — ⭐ 362
4. [bigedpauprof1983/commonvault](https://github.com/bigedpauprof1983/commonvault) — ⭐ 359
5. [onuncapca1973/patchmind-free-api-for-blender](https://github.com/onuncapca1973/patchmind-free-api-for-blender) — ⭐ 359
6. [righrasliastif1987/quadsmith](https://github.com/righrasliastif1987/quadsmith) — ⭐ 350
7. [shengshu-ai/Vidu-S3](https://github.com/shengshu-ai/Vidu-S3) — ⭐ 346 (Python)
8. [LoreanXavier/WinCompositorGuard](https://github.com/LoreanXavier/WinCompositorGuard) — ⭐ 308 (C++)
9. [VoiceStudio-Labs/VoiceStudio](https://github.com/VoiceStudio-Labs/VoiceStudio) — ⭐ 288 (Python)
10. [veristack-ai/id-document-verification-api-python](https://github.com/veristack-ai/id-document-verification-api-python) — ⭐ 242 (JavaScript)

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
