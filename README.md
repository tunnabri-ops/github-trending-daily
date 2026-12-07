# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-07)

1. [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) — ⭐ 1540 (JavaScript)
2. [atomsprout/vphone-windows](https://github.com/atomsprout/vphone-windows) — ⭐ 744 (PowerShell)
3. [huami1314/WCLab](https://github.com/huami1314/WCLab) — ⭐ 219 (Swift)
4. [d3xvn/pawn](https://github.com/d3xvn/pawn) — ⭐ 187 (Python)
5. [Aditya1404Sal/wasmdroid](https://github.com/Aditya1404Sal/wasmdroid) — ⭐ 142 (JavaScript)
6. [DelusionalWizard/DelusionFix](https://github.com/DelusionalWizard/DelusionFix) — ⭐ 134 (HLSL)
7. [kiyo2010/Fujitsu-Kozuchi-PHOTON-Rebuilt-Ver](https://github.com/kiyo2010/Fujitsu-Kozuchi-PHOTON-Rebuilt-Ver) — ⭐ 127 (C++)
8. [Eas00000n/persona-loop](https://github.com/Eas00000n/persona-loop) — ⭐ 124 (Python)
9. [sustawsenttechnologies/.code](https://github.com/sustawsenttechnologies/.code) — ⭐ 122 (C#)
10. [SatMiner/satminer](https://github.com/SatMiner/satminer) — ⭐ 116 (JavaScript)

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
