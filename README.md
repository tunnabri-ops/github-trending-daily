# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-24)

1. [zeeekh35k/deepseek-pojia](https://github.com/zeeekh35k/deepseek-pojia) — ⭐ 549 (Python)
2. [houlong-xiong/Harmonic-Reasoning](https://github.com/houlong-xiong/Harmonic-Reasoning) — ⭐ 547 (Python)
3. [owencherry/CVE-2026-142748-Defender](https://github.com/owencherry/CVE-2026-142748-Defender) — ⭐ 358
4. [owencherry/ASPNET-CVE-2026-142748-Hardening](https://github.com/owencherry/ASPNET-CVE-2026-142748-Hardening) — ⭐ 355
5. [imetn/homelab-os](https://github.com/imetn/homelab-os) — ⭐ 308 (Go)
6. [Roboparty/INTACT-Zero](https://github.com/Roboparty/INTACT-Zero) — ⭐ 299 (HTML)
7. [owencherry/NemesIIS-Shield](https://github.com/owencherry/NemesIIS-Shield) — ⭐ 253
8. [bharinosha/deepseek-harness-pojia](https://github.com/bharinosha/deepseek-harness-pojia) — ⭐ 253 (Python)
9. [Albert-Weasker/awesome-geo-benchmarks](https://github.com/Albert-Weasker/awesome-geo-benchmarks) — ⭐ 238
10. [cihataykas/talktofit-3d-exercises](https://github.com/cihataykas/talktofit-3d-exercises) — ⭐ 228 (Kotlin)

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
