# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-02)

1. [paipiange/uncensored-nsfw-ai-zh](https://github.com/paipiange/uncensored-nsfw-ai-zh) — ⭐ 723 (HTML)
2. [SandBar-developer/VIctory-SandBar](https://github.com/SandBar-developer/VIctory-SandBar) — ⭐ 221 (Rust)
3. [BrakemanCutters10/OBS-Studio-Windows-Portable](https://github.com/BrakemanCutters10/OBS-Studio-Windows-Portable) — ⭐ 199
4. [mxhm11cr/WSM](https://github.com/mxhm11cr/WSM) — ⭐ 192 (C++)
5. [theNetworkChuck/the-burrow](https://github.com/theNetworkChuck/the-burrow) — ⭐ 184 (TypeScript)
6. [RyouDYFZ/RecognizeMe](https://github.com/RyouDYFZ/RecognizeMe) — ⭐ 183 (Swift)
7. [paoloanzn/ane-native](https://github.com/paoloanzn/ane-native) — ⭐ 169 (C++)
8. [aasejacobsen56168/papaya-nsfw-llm](https://github.com/aasejacobsen56168/papaya-nsfw-llm) — ⭐ 154
9. [tsssgoofy/lowtide-vi](https://github.com/tsssgoofy/lowtide-vi) — ⭐ 145 (C++)
10. [rohamrajabzadeh/raspberry-vpn](https://github.com/rohamrajabzadeh/raspberry-vpn) — ⭐ 142 (Go)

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

## Run it yourself

```bash
node scripts/trending.mjs   # writes data/<today>.md, updates README
npm test                    # unit tests for the pure helpers (no network)
```

Node 18+ is all you need — no dependencies.

## License

MIT — see [LICENSE](LICENSE).
