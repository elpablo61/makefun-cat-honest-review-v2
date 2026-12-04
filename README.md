# Cat's Honest Review v2

[![Bounty](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/elpablo61/makefun-cat-honest-review-v2/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/elpablo61/makefun-cat-honest-review-v2/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

One line, at most 120 characters: the honest review a cat would give its human, in the cat's own first-person voice.

## The entry

> At 2am I yowled outside your locked door for an hour, then walked in, sniffed once, and left — that's the review.

113 characters. One sentence, one concrete detail (the locked bedroom door): the cat begs all night to be let in, then walks in, sniffs once, and leaves — the review is the indifference.

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), atomically via a temp file plus rename, and loud-fails if the line ever falls outside the 1–120 character gate or the written file does not byte-match the intended line.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
