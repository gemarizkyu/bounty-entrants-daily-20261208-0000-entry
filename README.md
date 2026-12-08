# Bring the Most People to the Bounties You Make on make.fun

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty--entrants--daily--20261208--0000-blue)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-green.svg)](https://nodejs.org/)

Entry for the make.fun daily bounty
**[bounty-entrants-daily-20261208-0000](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)** —
"Bring the most people to the bounties you make on make.fun".

## The idea

The entry is not a program that scores points by itself. It is the bounties
we launch ourselves on make.fun: free-to-enter, one-minute fun bounties that
anyone can join, and the house counts the distinct people who enter them.
`BOUNTY.json` names every bounty of ours to count; `main.ts` copies that file
to `/output` so the gate can read it. That is the whole program.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## Our bounties

| Bounty | Prize | Entry |
| ------ | ----- | ----- |
| [Fifteen Minutes to Excuse Yourself](https://make.fun/bounty/u-gru-gaming-fifteen-minutes-to-excuse-yourself-ca321b13) — funniest one-line excuse for being late to work, judged on humour | $5 (1st $2, 2nd $2, 3rd $1) | free |

Our sponsored bounty opens 8 Dec 2026 08:15 WIB and runs 20 hours, so it has
a full day to gather entrants before this bounty closes on 9 Dec 07:00 WIB.
It is listed once its $5 USDC prize deposit lands from our linked Solana
wallet; until the deposit is signed it stays a draft.

## How it works

- `BOUNTY.json` — the list of our bounties on make.fun (at most 100).
- `main.ts` — Node 22, standard library only. Copies `BOUNTY.json` from the
  repository root to `/output/BOUNTY.json`. No network, no clock, no secrets,
  deterministic: two runs write the same bytes.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`.

## Prize table of the parent bounty

Total pool **$100 USDC** shared by the top 50 entries by counted entrants:
1st $20 · 2nd $11 · 3rd $7 · 4th $5 · 5th $3 · 6th–14th $2 each ·
15th–50th $1 each. Deadline: 9 December 2026, 07:00 WIB.

## License

MIT — see [LICENSE](LICENSE).
