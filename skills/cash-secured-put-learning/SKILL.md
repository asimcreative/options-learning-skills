---
name: cash-secured-put-learning
description: "Teaches the cash-secured put: selling a put with the full purchase cash set aside, the obligation to buy shares at the strike, breakeven, the real worst case in money, assignment, how it compares with a limit order to buy, and the trap of selling puts on shares you would not want to own. Use when someone asks 'what is a cash secured put', 'selling puts to buy stock cheaper', 'how much can I lose selling a put', 'what happens when my put is assigned', 'the wheel strategy', or wants to study put selling before trying it."
license: MIT
---

# Cash-Secured Puts Explained

Selling a put means accepting an obligation to buy the underlying at the strike if assigned. A cash-secured put is the version where the full amount needed to buy the shares is held in the account for the whole time. The premium is small compared with what is at stake. This skill teaches the obligation first, the income second.

## Find out first

- The underlying, its price, and the strike and expiry the user is studying.
- Whether they would be glad to own the shares at the strike, for a long time, even if the price keeps falling after assignment. If not, this is the wrong lesson to act on.
- How much cash is set aside. Cash secured means strike x multiplier x contracts held free. Ask the user to confirm with their broker how the account holds that cash; some accounts let it be used as margin, which is a different and riskier position.
- Country and account type. Rules on which accounts may sell puts, and how premiums and assigned shares are taxed, differ. Send them to the broker and to official tax guidance.

## The obligation, in money

Hypothetical: stock at 52. Sell one 50 put for 1.20, 30 days out, multiplier 100.

```text
cash to set aside  = 50 x 100 = 5,000
premium received   = 1.20 x 100 = 120
effective buy cost = 50 - 1.20 = 48.80 per share if assigned
max gain           = 120 (the premium), if the stock stays at or above 50
max loss           = 48.80 x 100 = 4,880 if the stock goes to zero
```

| Price at expiry | Result |
|---|---|
| 60 | +120 (put expires, no shares) |
| 52 | +120 |
| 50 | +120 |
| 48.80 | 0 (breakeven) |
| 45 | -380 (bought at 50, worth 45, minus premium) |
| 30 | -1,880 |

Point out the shape: gains are capped at a small amount; losses grow all the way down. Compare: holding 100 shares from 52 to 30 loses 2,200. The put seller loses 1,880. The put is not a hedge; it is a slightly cushioned bet that the stock will not fall much.

## Compared with a limit order

A learner often frames this as "getting paid to wait to buy cheaper". Lay out the differences fairly:

- **Limit buy at 50:** costs nothing to place, can be cancelled any time, fills if price touches 50 and the order is reached. If the stock jumps to 70, the user simply does not buy.
- **Short 50 put:** pays 120, but the obligation runs to expiry or until bought back. If the stock rallies to 70, the user keeps 120 and misses the rest. If the stock gaps from 52 to 35 overnight, the put seller is assigned at 50, while the limit order would have filled near 35 if the open was below 50.

Neither is better in general. The user should see that the put trades upside and flexibility for the premium.

## Assignment and what follows

- American-style puts can be assigned early, most often when deep in the money with little time value left.
- After assignment, the user owns shares at the strike and the cash is used. They now carry the full risk of the shares.
- Some traders then sell calls on the assigned shares, a cycle often called "the wheel". Teach that each step is a separate decision; the cycle does not make losses on the shares disappear. See covered-call-learning.

Mechanics are in assignment-and-exercise.

## Choosing strikes and expiries

Have the user compare three strikes on one expiry:

```text
strike | premium | cash needed | effective buy cost | premium as % of cash | delta
```

Lower strikes pay less and are less likely to be assigned. Higher strikes pay more and are more likely to be assigned. Premium as a percentage of cash looks attractive when annualised, but annualising assumes the user can repeat it without a big loss, which is the risk being priced. Do not present annualised figures as expected returns.

## Traps

- Selling puts on a stock only because the premium is high. High premiums mean the market expects big moves.
- Selling puts sized to the account's buying power rather than to cash on hand. That is no longer cash secured.
- Rolling down and out repeatedly to avoid assignment while losses grow.
- Ignoring events: earnings, legal rulings or index changes before expiry.

## Learner checks

1. How much cash would be used if assigned, and what is the share price at breakeven?
2. What is the loss if the stock falls 40% by expiry?
3. Why might a limit order be a better fit for someone who only wants to buy if the price dips?

## Boundaries

The agent teaches and calculates. It does not pick stocks, strikes or sizes and does not place or roll trades. Selling puts can lose most of the cash set aside. Account permissions, margin rules and tax treatment vary, so the user should check with the broker and a licensed professional before trading.
