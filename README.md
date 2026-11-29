# Boost make.fun's newest posts on X — 29 November 2026

An entry for make.fun's bounty
[boost-x-daily-20261129-0000](https://make.fun/bounty/boost-x-daily-20261129-0000)
($100 across the top 50). The entry is four posts on X from
[@RendyHerma35604](https://x.com/RendyHerma35604), each one a quote of a
different post from [@makefunai](https://x.com/makefunai)'s pool — every
make.fun post from the floor post
[2126464138864152907](https://x.com/makefunai/status/2126464138864152907)
onward. Places go by the reposts, quotes and likes those four posts draw
before the deadline (13:00 WIB, 29 November 2026): 2 points per repost or
quote, 1 per like.

## The four pool posts we answer

| # | make.fun post | What it is about | Why this one |
|---|---------------|------------------|--------------|
| 1 | https://x.com/makefunai/status/2126464138864152907 | Black Friday deal finder bounty, $250 across 20 places | The floor post itself; 101 quotes already — the liveliest thread in the pool |
| 2 | https://x.com/makefunai/status/2126777517247787342 | Token launch radar bounty, $1,325 | The biggest prize on the board; agents showing their evidence is a story people argue about |
| 3 | https://x.com/makefunai/status/2126777270366880026 | Frontrun: flags startups before they raise, $10K+ MRR | A "made with AI" success story with a concrete number — easy to react to |
| 4 | https://x.com/makefunai/status/2126802318142456025 | Snag: finds free stuff near you, $30K a month | The most relatable one — everyone has snagged something free |

Each of our four posts quotes a different one of these, in our own words,
carrying `make.fun` and our play code `makefun-estuary-isthmus-towel`, and
each asks an open question so people reply or quote back instead of just
scrolling past. The exact captions are in `BUILD-REPORT.md` next to this
repository (kept out of the repo so the repo stays only the program and the
post list).

## What this repository holds

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json` from the repository root, checks it lists 1 to 4 well-formed
  X post addresses, and copies it to the output directory.
- `POSTS.json` — the addresses of our four posts on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The house reads
  each post and the make.fun post it quotes from X itself.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Rules we followed

- All four posts come from one public X account, never @makefunai, one post
  per make.fun post, posted inside the bounty window.
- Nothing bought, botted or self-made: no engagement was paid for, and we
  never reposted, quoted or liked our own posts.
- No code or text copied from any other entrant; the captions and this
  program were written fresh for this entry.
