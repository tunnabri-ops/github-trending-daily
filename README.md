# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-03)

1. [wrong-nebula/forma](https://github.com/wrong-nebula/forma) — ⭐ 3247 (Rust)
2. [mxhm11cr/WSM](https://github.com/mxhm11cr/WSM) — ⭐ 1800 (C++)
3. [matheusmongarde/zapflow](https://github.com/matheusmongarde/zapflow) — ⭐ 301 (JavaScript)
4. [TeacherPinpoint/LocalSend](https://github.com/TeacherPinpoint/LocalSend) — ⭐ 216
5. [ObsidianPacker/Stirling-PDF](https://github.com/ObsidianPacker/Stirling-PDF) — ⭐ 215
6. [cementostrichsport/Optimizer](https://github.com/cementostrichsport/Optimizer) — ⭐ 214
7. [PrivateInverter/ComfyUI](https://github.com/PrivateInverter/ComfyUI) — ⭐ 214
8. [SwimmerLadle/TranslucentTB](https://github.com/SwimmerLadle/TranslucentTB) — ⭐ 214
9. [Yottaflatrack/ExplorerPatcher](https://github.com/Yottaflatrack/ExplorerPatcher) — ⭐ 214
10. [shellleechsalvage/Vencord](https://github.com/shellleechsalvage/Vencord) — ⭐ 214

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
