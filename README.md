[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/Andikaraeng008/news-image-user-run-20261206/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/Andikaraeng008/news-image-user-run-20261206/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

# THE WORLD TODAY — Sunday 6 December 2026

Entry for the Make.fun user-run bounty
("Today's News in One Image: sum up Sunday 6 December 2026 in a single page",
u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1).

A one-page newspaper front page for Sunday 6 December 2026: masthead,
numbers strip, 3 large hero panels with drawn scenes, 10 story cards,
a world map with pins, a numbered "ALSO ON" list, a UTC timeline, a
DATE CHECK box and per-story verification badges — 37 dated, sourced
stories across 13 regions in total, all rendered with Python PIL into
`entry.png` (1024×1024, under 1 MiB).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies
`entry.png` to `<output dir>/entry.png`. Running it twice produces
byte-identical output.
