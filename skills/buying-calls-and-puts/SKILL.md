---
name: buying-calls-and-puts
description: "Teaches what really happens when you buy a call or buy a put: the three things that must go right (direction, size of move, timing), the breakeven price, choosing strike and expiration as a trade-off, sizing by money at risk, and the protective put as insurance on shares. Use when someone asks 'should I buy calls instead of shares', 'how do long calls work', 'buying puts to bet on a drop', 'what is a protective put', 'which strike should I pick', 'why did my call expire worthless', or plans to study a long option position."
license: MIT
---

# Buying Call and Put Options for Beginners

Buying an option caps the loss at the money paid. That makes it look like the safe way to start, and in one sense it is: the buyer cannot lose more than the premium plus fees. But a capped loss is still a loss, and long options can lose all of it even when the underlying moves the right way, if the move comes too late or is too small. This skill teaches what has to go right and how to compare choices.

## Before teaching, ask

- What the user expects: direction, how far, and by when. If they cannot say all three, show them that an option needs all three.
- The underlying, its current price, and two or three contracts they are curious about.
- Why options rather than the underlying. Common answers: smaller cash outlay, a capped loss, a hedge for shares they own. Each leads to a different lesson.
- How much money they could lose without harm. Make clear that a long option position can go to zero.

## Three things must go right

For a long call (a long put is the mirror image):

1. **Direction.** The underlying must rise.
2. **Size.** It must rise past the breakeven: strike plus premium paid plus fees.
3. **Timing.** It must get there before expiry, or soon enough that the remaining time value still covers the gap.

Shares need only the first, and they do not expire. Stating this plainly is the most useful single thing this skill does.

## Comparing strikes

Hypothetical: underlying at 100, 60 days to expiry, multiplier 100.

| Strike | Premium | Breakeven at expiry | Delta (illustrative) | Cost per contract |
|---|---|---|---|---|
| 90 call (ITM) | 11.70 | 101.70 | 0.80 | 1,170 |
| 100 call (ATM) | 5.50 | 105.50 | 0.52 | 550 |
| 110 call (OTM) | 2.00 | 112.00 | 0.25 | 200 |

What the table teaches:

- The OTM call is cheapest but needs the largest move to break even.
- The ITM call behaves most like shares and needs the smallest move, but costs most.
- If the underlying ends at 108, the 90 call is up 6.30, the 100 call is up 2.50, and the 110 call has lost all 2.00. Have the user compute each before showing the answers. Per contract that is +630, +250 and -200: the cheapest contract had the worst result for an 8% rise.

There is no correct strike. It is a trade-off between cost, the move needed and how much the position behaves like shares.

## Comparing expiries

Longer expiries cost more in money but usually decay more slowly per day and give the idea more time. Shorter expiries are cheaper but need the move to happen fast and lose time value quickly near the end. Ask the user to compare the same strike across two expiries and compute the daily decay as a share of premium for each. See theta-time-decay.

## Sizing in money, not contracts

Beginners often buy the same number of contracts they would have bought in shares divided by 100, or they pick a count by how cheap the option looks. Turn the decision into money:

- Total premium paid is the maximum loss. Is that amount acceptable to lose fully?
- What is the share-equivalent exposure? Use delta-explained. Ten cheap OTM calls can carry more exposure than intended.

## Puts as protection

A protective put is a put bought on shares the user already owns. It sets a floor below which further losses are offset, for the life of the put.

Hypothetical: owns 100 shares at 100. Buys one 95 put for 2.00.

- Worst case at expiry: shares fall to any price below 95. Loss = (100 - 95) + 2.00 = 7.00 per share, or 700.
- If the shares rise, the put expires worthless and the 2.00 is the cost of the protection.

Teach that protection has a running cost, like insurance. Rolling puts every month can add up to a large drag. The user should compare that cost with other ways to limit risk, such as a smaller position.

## Exiting

- Most long options are closed by selling them before expiry, not by exercising. Selling captures any remaining time value, while exercising early usually throws it away. Exceptions exist, for example around dividends for calls on stock; see assignment-and-exercise.
- An in-the-money option held to expiry may be exercised automatically by the broker's process, which can create a share position the account cannot pay for. Ask the user to read their broker's expiry policy. See expiration-day-checklist.
- Decide in advance the conditions for taking a loss or a profit. Write them down before entering a practice trade.

## Common beginner traps

- Buying far OTM short-dated options because the premium is small. A small premium usually means the market sees a large move as unlikely.
- Buying just before a scheduled event without checking implied volatility. See vega-implied-volatility.
- Averaging down repeatedly into a losing option as expiry nears.
- Using market orders on wide spreads. See options-chain-reading.

## Boundaries

The agent explains and calculates. It does not choose a strike, expiry or size, and does not place orders. Bought options often expire worthless, and the premium paid can be lost entirely. The user should read the broker's options risk disclosure and consider advice from a licensed professional before trading real money.
