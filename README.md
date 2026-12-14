# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-14)

1. [philschmidd/veyra-wallet](https://github.com/philschmidd/veyra-wallet) — ⭐ 980 (TypeScript)
2. [cayden970207/nb3-pixel-character-craft](https://github.com/cayden970207/nb3-pixel-character-craft) — ⭐ 584 (Python)
3. [Lunarion31/Sweep](https://github.com/Lunarion31/Sweep) — ⭐ 363 (Swift)
4. [FONSmartChain/fsc-signet](https://github.com/FONSmartChain/fsc-signet) — ⭐ 270 (Elixir)
5. [thita-ai/take-home-assignments](https://github.com/thita-ai/take-home-assignments) — ⭐ 241 (Python)
6. [sahenjp/RustXNG](https://github.com/sahenjp/RustXNG) — ⭐ 235 (Rust)
7. [yrlmz14/MacOS-on-Raspberry-Pi](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi) — ⭐ 212 (Python)
8. [waterdolphinkiller/sao-100-floors](https://github.com/waterdolphinkiller/sao-100-floors) — ⭐ 193 (Python)
9. [KJGX66F/FreeNexaNode](https://github.com/KJGX66F/FreeNexaNode) — ⭐ 182 (JavaScript)
10. [crispens/fanqiecli](https://github.com/crispens/fanqiecli) — ⭐ 172 (Shell)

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
