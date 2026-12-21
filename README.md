# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-21)

1. [LEXUGE/robotic](https://github.com/LEXUGE/robotic) — ⭐ 744
2. [GTA-VI-Port-DownIoad/.github](https://github.com/GTA-VI-Port-DownIoad/.github) — ⭐ 313
3. [math-fournity/jailbreaks](https://github.com/math-fournity/jailbreaks) — ⭐ 209
4. [mihawk-99/PS5_Mariachii](https://github.com/mihawk-99/PS5_Mariachii) — ⭐ 208 (C++)
5. [cicinauramaya/NemesIIS-Mitigation](https://github.com/cicinauramaya/NemesIIS-Mitigation) — ⭐ 205
6. [hitxueliang/cancel-without-pain](https://github.com/hitxueliang/cancel-without-pain) — ⭐ 192
7. [ycwdjb599-hub/ThreadFit](https://github.com/ycwdjb599-hub/ThreadFit) — ⭐ 192 (HTML)
8. [ESP-DECT/esp-dect](https://github.com/ESP-DECT/esp-dect) — ⭐ 171 (C)
9. [Lost-Ark-LOA-Logs/.github](https://github.com/Lost-Ark-LOA-Logs/.github) — ⭐ 149
10. [yaojingang/AIChat](https://github.com/yaojingang/AIChat) — ⭐ 127 (TypeScript)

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
