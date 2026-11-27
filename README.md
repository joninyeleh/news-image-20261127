[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/joninyeleh/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/joninyeleh/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# News Image — 27 November 2026

A single illustrated newspaper front page summarising the world's biggest
stories of Friday 27 November 2026:

- **EU budget talks collapse.** EU leaders called off a second day of
  budget talks in Brussels after 12 hours of deadlock over the €1.58
  trillion 2028–2034 budget; 24 states back a €45bn loan for Ukraine.
  (AP; Reuters; European Council)
- **NZ coalition one seat short.** The final election count gives Prime
  Minister Christopher Luxon's centre-right bloc 65 of 130 seats — one
  short of a majority — so he needs the Opportunity Party to stay in
  power. (Reuters)
- **Shares steady; oil near high.** Asian shares ended a bruising month
  steadier; Brent crude held near $96.19 a barrel as attacks on tankers
  in the Strait of Hormuz and Saudi energy sites lifted oil. (Reuters)
- **Duterte trial opens Monday.** Former Philippine president Rodrigo
  Duterte, 81, goes on trial at the International Criminal Court on
  Monday for alleged crimes against humanity — 85 murders and
  2 attempted murders. (Reuters)
- **Philippine trade gap record.** The Philippines posted a record
  $6.95bn trade deficit in October, with exports up 41.8% and imports
  up 50.4%. (Reuters)
- **Japan eyes $353bn defence plan.** Japan's government is considering
  ¥56.3 trillion ($353bn) of defence spending over five years from
  fiscal 2027. (Reuters / Asahi)

## Files

- `entry.png` — the poster (1024×1024 PNG, under 1 MiB)
- `main.ts` — copies `entry.png` to `MAKEFUN_OUTPUT_DIR` (default `/output`)
  and fails if the copy differs in size or bytes

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

Determinism was checked by running the program twice into separate
output directories and comparing the results:

- Both runs exit 0 and print `copied entry.png (474783 bytes)`.
- The two outputs are byte-identical (`cmp` reports no difference).
- sha256 of the output matches the source poster:
  `11c988335d2e9cd40a4500a6066dfbd0a4112c0e9eb7ead8a7b857e31d48b214`.
- The poster is 1024×1024 PNG, 474,783 bytes — under the 1 MiB limit.
- `main.ts` also verifies the PNG signature (magic bytes
  `89 50 4E 47 0D 0A 1A 0A`) before copying, so a corrupt source file
  fails loudly instead of producing a wrong entry.

## License

MIT — see `LICENSE`.
