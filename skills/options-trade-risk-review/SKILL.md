---
name: options-trade-risk-review
description: "Reviews a proposed options position before the user decides on it: confirms every leg, computes maximum loss and gain in money with fees, breakevens, share-equivalent exposure, events before expiration, liquidity, assignment exposure and fit against the user's own risk limit, then reports gaps plainly. Use when someone says 'check my options trade', 'is this position too risky', 'what can go wrong with this trade', 'review my spread before I place it', 'what is my real risk here', or pastes an order ticket for a second look."
license: MIT
---

# Options Trade Risk Check Before You Place It

People usually ask for a second look at a trade when they have already half decided to place it. The job here is not to say yes or no. It is to make every risk in the position visible in money, check it against the user's own rules, and flag anything they have missed. The agent reviews. The user decides and places any order.

## Ask for the full position

- Every leg: underlying, call or put, long or short, strike, expiry, contracts, multiplier, and the price they expect to pay or receive. An order ticket screenshot helps.
- Existing positions in the same underlying, which change the combined risk.
- Account size, cash, and the user's own maximum loss per trade if they have one. If they have none, explain why one helps, and let them choose a number. Do not choose it for them.
- The idea in one sentence: what they expect and by when.
- Their broker's fee per contract and exercise or assignment fees.

If any leg detail is missing or ambiguous, stop and ask. A wrong multiplier or a misread side changes everything.

## The review, in order

**1. Restate the position.** Write it back in plain words: "You would buy one 100 call and sell one 110 call, same expiry, paying a net 2.00 per share, 200 in total plus fees." Ask the user to confirm. Many errors are caught here.

**2. Expiry payoff.** Compute maximum loss, maximum gain and breakevens in money. Use payoff-diagram-builder. If either side is unlimited, say "unlimited" in plain letters, not a large number.

**3. Fit against the user's rule.** Compare maximum loss, including fees, with their maximum loss per trade and with the account size. If the maximum loss is unlimited, the position cannot fit a fixed money rule; say so.

**4. Exposure now.** Share-equivalent delta, plus a note on gamma, theta and vega direction. See the Greeks skills. State it like: "Right now this behaves like owning about 35 shares, loses about 4 a day if nothing moves, and loses about 9 for each point implied volatility falls."

**5. Events before expiry.** Earnings, dividends (with ex-dates from an official source), scheduled economic releases, product or legal decisions. Note what each event can do to price and to implied volatility.

**6. Liquidity.** Bid-ask spread for each leg as money per contract and the round-trip cost. Open interest and volume. See options-chain-reading.

**7. Assignment and expiry exposure.** For each short leg: style, chance of early assignment (time value, dividends), and the share and cash change if assigned. For each long leg: what automatic exercise would require. See assignment-and-exercise.

**8. Margin and approval.** Whether the user's account level permits the position and how margin is calculated. Ask them to check with the broker; do not state margin numbers from memory.

**9. Exit plan.** Does the user have a written condition for closing at a loss, closing at a gain, and handling expiry? If not, list that as a gap.

## Report format

```text
Position: (plain-words restatement)
Max loss: ... (including fees)       Max gain: ...       Breakeven: ...
Vs your rule: within / exceeds / cannot fit (unlimited)
Exposure now: delta ..., theta ..., vega ...
Events before expiry: ...
Liquidity: round-trip spread cost ...
Assignment / exercise: ...
Gaps found: (numbered list, most serious first)
Questions for you: (what only the user can answer)
```

Lead with the most serious gap. Do not soften "unlimited loss" or "exceeds your rule" into general caution.

## What counts as a serious gap

- Any undefined loss the user did not mention.
- Maximum loss above their own rule.
- A short leg that could leave them with shares they cannot afford.
- Holding through a scheduled event without having checked implied volatility.
- A leg with a spread so wide that the round trip eats a large part of the expected gain.
- No exit plan.

## Boundaries

The agent never tells the user to place, change or cancel the trade, never rates it as "good", and never submits an order. It does not predict where the price will go. If the user asks "should I do it?", answer that the decision is theirs, restate the main risks, and suggest discussing it with a licensed professional. All examples here are hypothetical. Options can lose money quickly, and some positions can lose more than the money put in.
