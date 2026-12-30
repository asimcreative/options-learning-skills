---
name: theta-time-decay
description: "Explains theta and option time decay: how much value an option loses per day with nothing else changing, why decay is uneven and speeds up for near-the-money options close to expiration, how weekends are treated, and what decay means for buyers and sellers. Use when someone asks 'what is theta', 'why is my option losing value every day', 'time decay explained', 'does theta speed up near expiration', 'how much do I lose per day holding this option', or is weighing short-dated against longer-dated options."
license: MIT
---

# Option Theta and Time Decay Explained

An option is a wasting asset. Each day that passes without the move the buyer hoped for, part of the time value disappears. Theta is the estimate of how much. Buyers pay it, sellers collect it, and neither gets it for free. This skill helps a learner measure decay on their own contracts and see why it is not a straight line.

## Inputs

- The option, its premium, its theta from the platform and the date.
- Days left to expiry.
- How the platform quotes theta: per share or per contract, per calendar day or per trading day. Platforms differ, so ask the user to check the help page. This one detail causes many wrong conclusions.
- How much of the premium is time value. Use option-premium-breakdown if the user has not split it yet.

## Reading the number

Theta is usually shown as a negative number for a bought option. Hypothetical: theta -0.05 on a call priced at 2.00, multiplier 100.

- With the underlying price and implied volatility unchanged, the option is expected to lose about 0.05 per unit over one day, or about 5 per contract.
- A seller of the same option has a theta of about +0.05 per unit: they gain that amount per day if nothing else moves.

"If nothing else moves" is the key phrase. In real markets, the underlying and volatility move every day, and their effects are often larger than theta.

## Why decay is uneven

Teach these patterns, and have the user check them by comparing the same strike across several expiries on a chain:

- **Near the money, decay speeds up into expiry.** A large share of an at-the-money option's time value is lost in the final weeks. The last few days can see the fastest daily losses.
- **Far out of the money, decay can look small in money terms** because there is little value left, but as a share of the remaining premium it can be large.
- **Deep in the money, time value is small**, so theta is small too.
- **Higher implied volatility means more time value, and so more to decay.**

A simple teaching picture is that time value for an at-the-money option shrinks roughly with the square root of time left, which is why the curve steepens at the end. Present it as a model shape, not a promise.

## Weekends and holidays

Pricing models and platforms treat non-trading days in different ways. Some spread decay over calendar days; some over trading days; market prices often adjust ahead of a weekend. The practical lesson: do not expect to collect three days of theta as a free gain over a weekend, and do not plan around a precise weekend effect. The user should observe their own platform's behaviour.

## Buyer and seller views

| | Buyer of an option | Seller of an option |
|---|---|---|
| Theta | Negative: pays decay | Positive: collects decay |
| Needs | A move large enough and soon enough to beat decay | The underlying to move less than the premium implies |
| Worst case | Loses the premium paid | Can lose far more than the premium collected |

A seller "earning theta" is being paid to carry risk, mainly gamma and gap risk. Positive theta does not mean a position is safe. See naked-option-selling-risks.

## Cost of waiting: worked example

Hypothetical at-the-money call bought at 4.00 with 45 days left. Say the user expects a move but is unsure when. Ask them to estimate the time value left at several dates using their platform's analysis tool, or a pricing calculator, with the underlying unchanged:

```text
days left | modelled option value (underlying unchanged)
45        | 4.00
30        | ?
15        | ?
5         | ?
```

Filling this in from their own tool shows how much the idea costs per week of waiting. It also shows why choosing an expiry that leaves time beyond the expected move matters for a buyer.

## Common mistakes

- Multiplying today's theta by the days left to get total decay. Theta changes daily, so this underestimates late decay for near-the-money options.
- Ignoring theta on long-dated options because it looks small per day. Over months it adds up.
- Blaming theta for every loss. Often implied volatility fell or the underlying moved the wrong way; check all three.
- Choosing very short expiries because they are cheap. They are cheap because there is little time for the move, and gamma and decay are both at their most intense.

## Learner checks

1. Is the user's theta per share or per contract, per calendar or trading day?
2. If nothing moves for a week, roughly how much would the position lose or gain?
3. Why does the same strike decay faster in its final two weeks than two months before?

## Boundaries

The agent explains decay and helps with arithmetic. It does not pick expiries or tell the user to buy or sell. Model estimates can differ from real prices. Options can lose their full value; trading decisions belong to the user, ideally with advice from a licensed professional.
