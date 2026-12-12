# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-12)

1. [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) — ⭐ 1051 (Python)
2. [MeshInfiltratorGuide/Lossless-Scaling-2026](https://github.com/MeshInfiltratorGuide/Lossless-Scaling-2026) — ⭐ 928 (HTML)
3. [anomalyco/blood](https://github.com/anomalyco/blood) — ⭐ 778
4. [51bodila/awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading) — ⭐ 727 (Python)
5. [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) — ⭐ 477 (C++)
6. [matedor159/almacen-mvp](https://github.com/matedor159/almacen-mvp) — ⭐ 344 (C#)
7. [hejingzhouai/geminidock](https://github.com/hejingzhouai/geminidock) — ⭐ 326 (Python)
8. [lostfnm/hotd0g](https://github.com/lostfnm/hotd0g) — ⭐ 302 (Objective-C)
9. [lmdk321321/AI-API-Gateway-Rankings](https://github.com/lmdk321321/AI-API-Gateway-Rankings) — ⭐ 275 (HTML)
10. [MANMAY01-bug/local-llm-chat-ui](https://github.com/MANMAY01-bug/local-llm-chat-ui) — ⭐ 223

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
