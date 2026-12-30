---
name: naked-option-selling-risks
description: "Explains, with stress tests, why selling options without the shares, cash or a protective option behind them carries large or unlimited loss: overnight gaps, margin that grows as the trade goes wrong, forced liquidation, short squeezes and the small-wins, rare-huge-loss pattern. Use when someone asks 'is selling naked options safe', 'how much can I lose selling a naked call', 'naked put risk', 'uncovered options risk', 'why did my margin requirement jump', 'selling options for income', or is thinking about short options without cover."
license: MIT
---

# Risks of Selling Naked Options

Selling an option without owning the underlying, holding the cash to buy it, or holding another option to cap the loss is called selling naked or uncovered. The seller collects a premium that is fixed and small. The loss is not fixed. For a naked call it has no upper limit. This skill does not teach how to sell naked options. It teaches the learner to measure the risk honestly, so they understand why brokers restrict this and why many professionals avoid it or size it with great care.

## Open with these questions

- Which position the user has in mind: naked call, naked put, or a short straddle or strangle (selling both).
- Whether they already hold such a position. If yes, focus on understanding the current risk and steer them to their broker's margin page and a licensed professional. The agent does not manage, adjust or close the position.
- Their account size and how much the position could lose under the stress tests below.
- Their broker's margin rules for uncovered options. These differ by broker, product and country and can change without notice. The agent must not state margin numbers from memory.

## Why the payoff is lopsided

At expiry, per unit:

```text
short call result = premium - max(0, S - K)    -> no floor as S rises
short put result  = premium - max(0, K - S)    -> worst at S = 0
```

Hypothetical naked call: stock at 100, sell one 110 call for 1.50, multiplier 100. Maximum gain is 150.

| Stock at expiry | Result |
|---|---|
| 105 | +150 |
| 111.50 | 0 |
| 130 | -1,850 |
| 160 | -4,850 |
| 200 | -8,850 |

There is no row where the loss stops. A takeover bid, a surprise result or a crowded short squeeze can move a stock far past any strike in one session.

## Stress-test the position

Ask the user to fill in this table for their idea, using moves they choose and say out loud are plausible for this underlying, including at least one that feels extreme:

```text
scenario                         | underlying price | position loss | % of account
overnight gap 10% against        |                  |               |
overnight gap 25% against        |                  |               |
worst one-day move on record     |                  |               |
IV doubles, price unchanged      |                  |               |
```

Two lessons usually follow. First, losses at the extreme rows are many times the premium. Second, the volatility row shows a paper loss even without any price move, because the option's price rises when implied volatility rises.

## Margin works against the seller

- Uncovered positions need margin, and the requirement usually grows as the position moves against the seller. The cash buffer shrinks at the same moment the requirement rises.
- If the account cannot meet a margin call, the broker may close positions without asking, at whatever price is available, often at the worst time.
- Brokers can raise requirements during volatile periods. A position that fit yesterday may not fit tomorrow.

Ask the user to find, in writing from their broker: how margin on uncovered options is calculated, when a call is issued, how long they have to meet it, and whether the broker may liquidate first.

## The pattern behind "income"

Selling far out-of-the-money options wins most of the time and pays a little each time. Then, occasionally, one loss erases many months of gains, or more. A long run of wins tells the learner little about the size of the next loss. Avoid any claim that a high win rate makes this safe. The useful question is: "Can this account survive the worst plausible move, and the one after it?"

## Specific hazards

- **Short calls and borrowing.** If a naked call is assigned, the account becomes short shares. Short shares may face borrowing fees, recall, and dividend payments owed to the lender.
- **Early assignment** on American-style options can arrive any day.
- **Liquidity drains in stress.** Spreads widen sharply when the market is moving, so closing costs rise exactly when the seller wants out.
- **Trading halts.** If the underlying halts, the option may not be closable until it reopens, often at a very different price.
- **Index and futures options.** Contract sizes can be large, so one contract can carry very large exposure. Read the specification.

## Safer ways to learn the same idea

Point the learner to versions with a cap on loss, while being clear they still lose money when wrong:

- Buy a further option to turn a naked short into a vertical spread. See vertical-spread-learning.
- Sell puts only with full cash set aside. See cash-secured-put-learning.
- Sell calls only against shares already owned. See covered-call-learning.
- Practice in a paper account first. See options-paper-trading-plan.

## Boundaries

The agent explains and stress-tests. It never recommends selling uncovered options, never sizes such a trade, and never places, adjusts or closes positions. Naked option selling can lose more than the account holds. Brokers restrict it for that reason. The user should read their broker's risk disclosure and speak with a licensed professional before going near it with real money.
