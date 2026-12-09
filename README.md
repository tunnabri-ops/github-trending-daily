# 📈 GitHub Trending Daily

A daily archive of GitHub's most-starred **new** repositories — updated automatically every morning (08:00 Dhaka) by a GitHub Action. No token, no server, no cost.

<!-- TRENDING:START -->
## Today (2026-12-09)

1. [RitOnchain/awesome-claude-trading](https://github.com/RitOnchain/awesome-claude-trading) — ⭐ 924 (Python)
2. [bunnymarcus/nano-banana-3-api](https://github.com/bunnymarcus/nano-banana-3-api) — ⭐ 699 (Python)
3. [veristack-ai/face-recognition-api-javascript](https://github.com/veristack-ai/face-recognition-api-javascript) — ⭐ 244 (JavaScript)
4. [veristack-ai/id-document-verification-api-javascript](https://github.com/veristack-ai/id-document-verification-api-javascript) — ⭐ 242 (JavaScript)
5. [veristack-ai/id-document-verification-api-python](https://github.com/veristack-ai/id-document-verification-api-python) — ⭐ 241 (Python)
6. [veristack-ai/face-recognition-api-python](https://github.com/veristack-ai/face-recognition-api-python) — ⭐ 241 (Python)
7. [veristack-ai/synthetic-test-documents-api-python](https://github.com/veristack-ai/synthetic-test-documents-api-python) — ⭐ 241 (JavaScript)
8. [veristack-ai/synthetic-test-documents-api-javascript](https://github.com/veristack-ai/synthetic-test-documents-api-javascript) — ⭐ 241 (JavaScript)
9. [erkamyaman/sleepytoken](https://github.com/erkamyaman/sleepytoken) — ⭐ 231 (Rust)
10. [weightspacelabs/theta](https://github.com/weightspacelabs/theta) — ⭐ 157 (Python)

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
