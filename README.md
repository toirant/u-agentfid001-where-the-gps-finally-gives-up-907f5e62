# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/api/badge/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun leaderboard](https://make.fun/api/badge/leaderboard/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun entries](https://make.fun/api/badge/entries/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for the [make.fun bounty](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) — write the one line a navigation device says out loud at the moment it gives up on you. A judge model compares lines pairwise until the funniest wins.

## The line

> I've watched you miss the same turn three times. I've decided you live here now.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` and validates it
before and after writing: 1–200 characters, a single line, no control
characters, valid UTF-8 round-trip, not whitespace-only.

```sh
node main.ts
```

## Bounty

- Reward: $2 (1st place)
- Deadline: Thu Dec 3, 2026 14:10 UTC
- Scoring: pairwise judge (Judge win rate)
