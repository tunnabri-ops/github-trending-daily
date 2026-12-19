# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-19)

1. [pridesupplieradjust/Lossless-Scaling-2026](https://github.com/pridesupplieradjust/Lossless-Scaling-2026) — ⭐ 383 (HTML)
2. [Lossless-ScaIing-New-Update/.github](https://github.com/Lossless-ScaIing-New-Update/.github) — ⭐ 250
3. [Minecraft-Jenny-Mods/.github](https://github.com/Minecraft-Jenny-Mods/.github) — ⭐ 243
4. [Free-Fire-Aimbot-Modmenu/.github](https://github.com/Free-Fire-Aimbot-Modmenu/.github) — ⭐ 237
5. [nekt0/free-trading-apis](https://github.com/nekt0/free-trading-apis) — ⭐ 165 (JavaScript)
6. [QazSmartVision-AI/ALPR-SDK-Android-iOS](https://github.com/QazSmartVision-AI/ALPR-SDK-Android-iOS) — ⭐ 162
7. [QazSmartVision-AI/FaceSDK-Windows-Linux](https://github.com/QazSmartVision-AI/FaceSDK-Windows-Linux) — ⭐ 160
8. [HoneyWhiteCloud/DirtyWrap-Android](https://github.com/HoneyWhiteCloud/DirtyWrap-Android) — ⭐ 147 (C)
9. [JoasASantos/artex-arsenal-kit](https://github.com/JoasASantos/artex-arsenal-kit) — ⭐ 141 (Python)
10. [V3sr/chonk.cpp](https://github.com/V3sr/chonk.cpp) — ⭐ 137 (Python)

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
