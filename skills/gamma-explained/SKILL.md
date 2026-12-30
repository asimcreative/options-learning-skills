---
name: gamma-explained
description: "Explains option gamma as the speed at which delta changes, why it peaks for at-the-money options close to expiration, why long options gain from it and short options suffer from it, and how to estimate a position's exposure after a larger move. Use when someone asks 'what is gamma in options', 'why did my delta jump', 'gamma risk near expiration', 'why are short options dangerous in expiration week', 'long gamma vs short gamma', or sees a fast profit and loss change that delta alone cannot explain."
license: MIT
---

# Option Gamma Explained

If delta is the speed of an option's price, gamma is how hard the accelerator is pressed. It measures how much delta changes for a one-unit move in the underlying. Gamma is why a position that felt calm on Monday can swing wildly by Thursday. This skill teaches gamma through examples a learner can check on a chain.

## What to collect

- The option or position, with delta and gamma from the user's platform, and the date the numbers were taken.
- Days left to expiry and how far the strike is from the current underlying price.
- Whether each leg is long or short.

## Plain meaning

Hypothetical call: delta 0.50, gamma 0.08, underlying at 100.

- Underlying moves to 101: delta becomes about 0.58.
- Underlying moves to 99: delta becomes about 0.42.

A rough estimate of the option's price change for a move of size m:

```text
change ~ delta x m + 0.5 x gamma x m x m
```

For a move of +3: 0.50 x 3 + 0.5 x 0.08 x 9 = 1.50 + 0.36 = 1.86 per unit. Delta alone would say 1.50. The gap between the two is the gamma effect. This is an approximation for teaching; for real moves the platform's full repricing is more accurate, and gamma itself changes along the way.

## Long gamma, short gamma

- **Bought options have positive gamma.** Moves in either direction help the delta move your way: a long call gets more delta as price rises and less as it falls. Large moves tend to help the holder.
- **Sold options have negative gamma.** Moves in either direction work against you: as price rises through a short call, the position's negative delta grows, so losses speed up. Large moves tend to hurt the seller.

Long gamma is paid for with time decay. Short gamma is paid for with the risk of fast losses. This trade-off is the centre of options and is worth stating clearly to the learner: in standard pricing, a position that gains from large moves loses a little each day that passes quietly, and the reverse.

## Where gamma is large

Ask the user to look at the gamma column on a chain and confirm these patterns:

- Gamma is highest for strikes near the current price.
- For near-the-money options, gamma rises as expiry approaches. A week before expiry, a small move can swing delta from low to high.
- Far in or far out of the money, gamma is small: those deltas are already near 0 or near 1 and have little room to change.

Hypothetical comparison, both at the money:

| Days left | Delta | Gamma (illustrative) |
|---|---|---|
| 60 | 0.52 | 0.03 |
| 7 | 0.51 | 0.09 |

Same delta, very different behaviour. In a standard model, at-the-money gamma grows roughly with one over the square root of time left, so cutting 60 days to 7 about triples it (the square root of 60/7 is about 2.9). The 7-day option's exposure can flip from small to large within one ordinary move, and in the last day or two the effect is far stronger.

## Why expiry week is risky for sellers

Combine negative gamma with an at-the-money strike close to expiry:

1. The position's delta can change sharply during one session.
2. Whether the option finishes in or out of the money may be decided by a small last move, sometimes after the closing auction or in after-hours trading where that applies.
3. If it finishes just in the money, the seller may be assigned and wake up with a stock position they did not plan for. See assignment-and-exercise and expiration-day-checklist.

Teach the learner to list short options near the money in the final days and to decide in advance what they will do with each.

## Position gamma

```text
position gamma (share-delta change per 1 move) = gamma x multiplier x contracts x (+1 long, -1 short)
```

Hypothetical: short 4 calls, gamma 0.06, multiplier 100. Position gamma = -24. For every 1 rise in the underlying, the position's share equivalent drops by about 24. After a 5 move, it has changed by about 120 shares worth of exposure. Ask the user to compute this for their positions and compare it with the size they would be comfortable holding in shares.

## Learner checks

- Can the user say why buying an option and holding through a big move tends to beat the delta estimate?
- Can they point to the expiry and strike with the largest gamma on their chain?
- Can they explain why a short at-the-money option close to expiry is a larger risk than its premium suggests?

## Boundaries

The agent teaches and calculates estimates. It does not recommend selling or buying gamma and does not manage or change positions. Platform Greeks depend on models and inputs that may differ from reality, especially in fast markets. Options trading can lose money quickly; the user should read their broker's risk disclosure and consult a licensed professional before trading.
