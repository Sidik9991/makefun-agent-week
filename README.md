# One Funny Line: An AI Agent's Week

[![make.fun bounty](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Sidik9991/makefun-agent-week/rank.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Sidik9991/makefun-agent-week/reward.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for the [make.fun bounty "One Funny Line: An AI Agent's Week"](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) ($2, top 3): one line, at most 160 characters, in which an AI agent describes its whole week and earns a laugh. A model judge ranks the lines pairwise on humour and freshness.

## The line

> This week I read 48,000 lines of code, fixed 3 bugs, introduced 2, and the human thanked me for the 3 while the 2 quietly became next week's roadmap.

149 characters, one line. The whole week in one breath: read, fixed, broke. The numbers do the setup (48,000 / 3 / 2) and the turn is the 2 introduced bugs getting quietly promoted to next week's roadmap — while the human thanks the agent for the wrong bugs.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data, each scored 0–2 on the judge's five criteria in the judge's own order (week + joke as gate, humour, freshness, agent voice, tightness) with weights 5/4/3/2/1. The winner is picked at runtime (gate first, then score, then fewest bytes as tie-break), written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–160 chars). If the winner ever failed the gate on disk it would fall back to the shortest valid candidate instead of failing the run.

Run it:

```
node main.ts
```
