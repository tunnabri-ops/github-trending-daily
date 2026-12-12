# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-12)

1. [MeshInfiltratorGuide/Lossless-Scaling-Desktop](https://github.com/MeshInfiltratorGuide/Lossless-Scaling-Desktop) — ⭐ 961 (HTML)
2. [CustodianSpire/Lossless-Scaling-2026](https://github.com/CustodianSpire/Lossless-Scaling-2026) — ⭐ 466
3. [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) — ⭐ 357 (Python)
4. [matedor159/almacen-mvp](https://github.com/matedor159/almacen-mvp) — ⭐ 337 (C#)
5. [51bodila/awesome-chatgpt-trading](https://github.com/51bodila/awesome-chatgpt-trading) — ⭐ 229 (Python)
6. [MANMAY01-bug/local-llm-chat-ui](https://github.com/MANMAY01-bug/local-llm-chat-ui) — ⭐ 223
7. [seg6/underlay](https://github.com/seg6/underlay) — ⭐ 125 (Rust)
8. [maobao-ai/banana3-3d-poster](https://github.com/maobao-ai/banana3-3d-poster) — ⭐ 124 (Python)
9. [letaidowaht/threads-themes](https://github.com/letaidowaht/threads-themes) — ⭐ 122 (JavaScript)
10. [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) — ⭐ 97 (C++)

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
