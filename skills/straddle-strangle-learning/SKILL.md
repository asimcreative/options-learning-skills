---
name: straddle-strangle-learning
description: "Teaches straddles and strangles, the positions that bet on the size of a move rather than its direction: long versions that need a big move to pay for two premiums, short versions with large or unlimited loss, the two breakevens, the move the market has priced in, and IV crush around earnings. Use when someone asks 'what is a straddle', 'straddle vs strangle', 'how to trade earnings with options', 'how big a move do I need for a straddle', 'short strangle risk', 'earnings expected move', or wants to study volatility positions."
license: MIT
---

# Straddles and Strangles Explained

A straddle is a call and a put on the same underlying, same expiry, same strike. A strangle uses a call above the price and a put below it. Bought, they profit from a large move in either direction. Sold, they profit if the price stays inside a range. In both cases, the learner is really trading the size of the move against what the market has already priced in. This skill teaches the arithmetic and the risks of each side.

## Gather

- Underlying price, expiry, and the strikes and premiums of each leg (mids for learning, bid and ask for real costs).
- Multiplier and fees.
- Any scheduled event before expiry, with the date from an official source.
- Implied volatility of each leg. Read vega-implied-volatility first if the user is new to it.

## The shapes

```text
long straddle (strike K, total premium P):
    breakevens = K - P and K + P
    max loss   = P (if price ends exactly at K)
    max gain   = unlimited above, large below (down to price zero)

long strangle (put strike Kp < call strike Kc, total premium P):
    breakevens = Kp - P and Kc + P
    max loss   = P (if price ends between Kp and Kc)

short straddle or strangle: the mirror image
    max gain   = P
    max loss   = unlimited above, large below
```

## Worked example: long straddle before an event

Hypothetical: stock at 80. Buy 80 call at 4.00 and 80 put at 3.60, multiplier 100. Total premium 7.60, or 760 per straddle.

| Price at expiry | Call | Put | Total per unit | Per straddle |
|---|---|---|---|---|
| 65 | 0 | 15.00 | +7.40 | +740 |
| 72.40 | 0 | 7.60 | 0 | 0 |
| 80 | 0 | 0 | -7.60 | -760 |
| 87.60 | 7.60 | 0 | 0 | 0 |
| 95 | 15.00 | 0 | +7.40 | +740 |

The stock must move 7.60 either way, about 9.5%, just to break even at expiry. Ask the user: has this stock moved that much on past events? They can check historical prices themselves. The total premium is the market's rough estimate of the move; the long straddle wins only if the real move is larger.

## The event problem

Implied volatility often rises before a scheduled event and falls after it. A straddle bought just before an event and held after it loses the event premium even if the stock moves. The question is never "will it move?" but "will it move more than what I paid for?"

Have the user estimate, with the platform's analysis tool, the straddle value the day after the event under two cases: the stock unchanged with implied volatility back at its usual level, and the stock moved by the amount the premium implied. The first case often shows a large loss with no price change.

## Straddle or strangle

| | Straddle | Strangle |
|---|---|---|
| Cost | Higher | Lower |
| Move needed to reach a breakeven | Smaller | Larger, because strikes start away from the price |
| Max loss zone (long) | One price, the strike | A range between the strikes |

Neither is better in general. The strangle is cheaper, and the price of that is needing a bigger move. Have the user compute both breakeven distances on the same chain to see it.

## Selling straddles and strangles

Short versions collect two premiums and win if the price stays calm. They carry:

- Unlimited loss if the price rises, and large loss if it falls.
- Negative gamma: losses accelerate as the price moves away. See gamma-explained.
- Rising losses if implied volatility increases, even with no move.
- Assignment risk on whichever leg goes in the money.

This is uncovered selling. Teach the risk with naked-option-selling-risks and the defined-loss alternative (adding further-out bought options, a structure often called an iron condor or iron butterfly), while being clear that defined-loss versions still lose their full maximum when wrong.

## Learner checks

1. What are the two breakevens in price and as a percent move?
2. What does the position lose if the stock does not move and implied volatility falls back after an event?
3. For a short version: what is the loss after a 20% move, and does it fit the user's own limit?

## Boundaries

The agent teaches and calculates. It does not suggest trading any event, picks no strikes and places no orders. Long straddles and strangles can lose the whole premium, and short ones can lose many times the premium received. The user should check broker approval rules and talk with a licensed professional before trading.
