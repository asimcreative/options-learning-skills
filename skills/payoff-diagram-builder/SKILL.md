---
name: payoff-diagram-builder
description: "Builds an at-expiration profit and loss table and payoff diagram for single options, stock plus options and multi-leg spreads, with a small included script, and reads off maximum gain, maximum loss and breakeven prices in money. Use when someone asks 'draw the payoff diagram', 'options profit calculator', 'what is my max loss on this option', 'where is my breakeven', 'show profit at different stock prices', 'payoff of a spread', or wants to see what a position pays before trading it."
license: MIT
---

# Option Payoff Diagram and Profit Table

A payoff diagram shows profit or loss at expiry across a range of underlying prices. It is the single best tool for seeing what a position really is, because it ignores opinions and shows only arithmetic. This skill builds the table by hand or with the included script, then reads the three numbers that matter: worst case, best case and breakeven.

## Collect each leg

For every part of the position, ask for:

- Type: call, put or the underlying itself.
- Side: long (bought) or short (sold).
- Strike, for options.
- Premium paid or received per unit, or the entry price for the underlying.
- Number of contracts and the multiplier. Read the multiplier from the contract details; do not assume.
- Expiry. All legs must share one expiry for a simple expiry diagram. Positions with different expiries (calendars, diagonals) cannot be drawn this way, because the longer leg still has time value when the shorter one expires. Say so and treat those separately.

## The per-unit rules

```text
long call   = max(0, S - K) - premium
short call  = premium - max(0, S - K)
long put    = max(0, K - S) - premium
short put   = premium - max(0, K - S)
long stock  = S - entry
short stock = entry - S
```

S is the underlying price at expiry and K the strike. Multiply each by contracts and multiplier, then add the legs.

## Build the table

1. Pick a price range wide enough to show what happens far below the lowest strike and far above the highest. A good start is roughly 30% either side, then widen if the ends are still changing slope.
2. Always include every strike and every breakeven as rows. That is where the shape bends.
3. Always include a price of zero. For short puts and long stock this row shows the real worst case.
4. Compute each leg and the total for every row.

The script [payoff.mjs](payoff.mjs) does this. Save the legs as JSON and run `node payoff.mjs legs.json`, or pass a low, high and step: `node payoff.mjs legs.json 80 130 5`. It adds every strike as a row, prints the value at a price of zero, lists the breakevens, and warns when losses keep growing as price rises. It checks each leg and stops with a message if a type, side, strike or premium is missing.

Leg format, one object per leg:

```json
[
  { "type": "stock", "side": "long", "premium": 50, "qty": 100 },
  { "type": "call", "side": "short", "strike": 55, "premium": 1.5, "qty": 1, "multiplier": 100 }
]
```

For a stock leg, `premium` is the entry price and `qty` is the number of shares (multiplier 1). For an option leg, `qty` is contracts and `multiplier` defaults to 100, so set it whenever the contract differs.

## Worked example: a long call

Hypothetical: buy one 100 call for 3.00, multiplier 100.

| Price at expiry | Per unit | Per contract |
|---|---|---|
| 80 | -3.00 | -300 |
| 100 | -3.00 | -300 |
| 103 | 0.00 | 0 |
| 110 | 7.00 | 700 |
| 120 | 17.00 | 1,700 |

Read-off: maximum loss 300 (the premium) at any price at or below 100. Breakeven 103 (strike plus premium). Gains keep growing above 103, with no cap.

## Worked example: a bull call spread

Hypothetical: buy one 100 call for 3.00 and sell one 110 call for 1.00. Net debit 2.00.

| Price at expiry | Long 100 call | Short 110 call | Total per unit |
|---|---|---|---|
| 90 | -3.00 | +1.00 | -2.00 |
| 100 | -3.00 | +1.00 | -2.00 |
| 102 | -1.00 | +1.00 | 0.00 |
| 110 | +7.00 | +1.00 | +8.00 |
| 120 | +17.00 | -9.00 | +8.00 |

Maximum loss 200 per spread, maximum gain 800 (width 10 minus debit 2, times 100), breakeven 102.

## Reading the shape

Teach the user to name these from any diagram:

- **Left end.** What happens if the underlying collapses. Flat means capped; sloping down means losses keep growing until the price reaches zero.
- **Right end.** What happens if it soars. A downward slope here means losses with no upper limit. That is the shape of a short call without shares or a long call to cover it, and the agent must point it out every time.
- **Kinks.** Each strike is a bend.
- **Breakevens.** Where the line crosses zero.

## What the diagram leaves out

Say these plainly, because a clean diagram can look safer than reality:

- Fees, commissions and the bid-ask spread. Add them to the premium for a truer breakeven.
- Value before expiry. Before expiry the curve is smoother because options still hold time value. A position can show a loss today at a price that is profitable at expiry, and the reverse.
- Early assignment on short American-style legs, which can turn a spread into a stock position before expiry. See assignment-and-exercise.
- Gaps. The underlying can jump past several strikes overnight.
- Margin. A defined-loss shape can still need margin, and an undefined-loss shape can need a lot.

## Check the result

- Recompute one middle row by hand and compare with the table or script output.
- Maximum loss for a long-only position should equal the total premium paid plus fees.
- For a vertical spread, maximum gain plus maximum loss should equal the strike width times the multiplier.
- Ask the user to state, in money, the worst outcome and the price at which it happens. If they cannot, the diagram has not done its job yet.

The agent draws and explains. It does not tell the user to enter the position and never sends an order.
