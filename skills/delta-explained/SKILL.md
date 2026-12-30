---
name: delta-explained
description: "Teaches option delta in plain words: how much an option's price moves for a small move in the underlying, why calls and puts have opposite signs, how to turn a position into share-equivalent exposure, and why delta is only a rough stand-in for the chance of finishing in the money. Use when someone asks 'what is delta in options', 'what does a 0.30 delta mean', 'is delta the probability of profit', 'how many shares is my option position like', 'position delta', 'delta neutral', or is confused by the delta column on a chain."
license: MIT
---

# Option Delta Explained

Delta answers one question: if the underlying moves up by one unit, roughly how much does this option's price change? It is the first Greek to learn because it turns a confusing option position into something a stock trader already understands, a number of shares. This skill teaches the idea, the arithmetic and the places where delta misleads.

## Ask first

- Which option, with its quoted delta from the user's platform. Platforms compute Greeks with their own models and inputs, so two screens can show slightly different deltas for the same contract.
- How the platform displays it: as a decimal (0.45) or scaled per contract (45). Check the platform's help page.
- Whether the user holds one leg or several. Position delta is where delta becomes useful.

## The core idea

- A call's delta runs from 0 to +1. Deep in the money it approaches +1; far out of the money it approaches 0; near the money it is around +0.5.
- A put's delta runs from 0 to -1. The sign is negative because a put gains when the underlying falls.
- Shares have a delta of +1 each. Short shares, -1 each.
- Selling an option flips the sign. A short call has negative delta; a short put has positive delta.

Hypothetical: a call with delta 0.40, underlying at 50. If the underlying rises to 51 quickly, the call's price rises by about 0.40. If it falls to 49, the call falls by about 0.40. "Quickly" matters, because time decay and volatility changes also act on the price.

## Share-equivalent exposure

This is the most practical use of delta.

```text
position delta (in shares) = delta x multiplier x contracts x (+1 long, -1 short)
```

Hypothetical position, multiplier 100:

| Leg | Delta | Contracts | Side | Share equivalent |
|---|---|---|---|---|
| Call | 0.60 | 3 | long | +180 |
| Put | -0.25 | 2 | long | -50 |
| Call | 0.30 | 3 | short | -90 |
| Total | | | | +40 |

The whole position currently behaves roughly like owning 40 shares. If the underlying rises by 1, the position gains about 40 in money, for now. Ask the user to do this table for their own position. It often reveals that three "small" options add up to more exposure than they thought, or that two legs cancel out.

## Delta and probability

Many traders use delta as a quick estimate of the chance an option ends in the money: a 0.30 delta call is read as "about a 30% chance". Teach it as a rough rule of thumb with clear limits:

- It comes from a pricing model, and the model's chance figure is not identical to delta.
- The model uses implied volatility, which is the market's price for movement, not a forecast that will come true.
- "In the money at expiry" is not the same as "profitable". A call can finish slightly in the money and still lose money because of the premium paid.
- Real price moves include jumps that models smooth over.

So a statement like "this short put has a 0.15 delta, so I win 85% of the time" needs correcting. The chance of a loss is not the same as the size of the loss, and one large loss can wipe out many small wins.

## Delta changes

Delta is not fixed. It moves when:

- The underlying moves. That rate of change is gamma. See gamma-explained.
- Time passes. Out-of-the-money deltas tend to shrink toward 0 and in-the-money deltas grow toward 1 as expiry nears.
- Implied volatility changes. Higher volatility pulls deltas toward the middle; lower volatility pushes them toward 0 or 1.

So a position that is "delta neutral" now will not stay neutral. Neutral means no first-order exposure to a small move at this moment, not "no risk".

## Exercise for the learner

Give the user three hypothetical contracts and ask them to predict, then check against a chain:

1. Which has the delta closest to 1: a deep in-the-money call, an at-the-money call or a far out-of-the-money call?
2. What is the share equivalent of short 2 puts with a delta of -0.35 and a multiplier of 100? (Answer: +70.)
3. If the underlying jumps by 5, why will a delta-only estimate be off? (Answer: delta itself changes during the move.)

## Traps

- Reading the per-contract display as a per-share number, or the reverse.
- Adding deltas across different underlyings as if they were one. A 100-delta position in a calm fund and a 100-delta position in a volatile stock carry different risk.
- Using delta for large moves. It is a local measure.
- Assuming hedging with delta removes risk. Gaps, gamma and volatility changes remain.

## Boundaries

The agent explains and calculates. It does not suggest a delta to trade or a hedge to place, and never places orders. Real positions carry real risk of loss; the user should confirm decisions with a licensed professional.
