---
name: vertical-spread-learning
description: "Teaches the four vertical spreads (bull call, bear put, bull put, bear call): debit versus credit, maximum gain and loss, breakevens, how width and strike choice trade off, and the hidden risks of early assignment and pin risk on the short leg. Use when someone asks 'what is a credit spread', 'debit spread vs credit spread', 'max loss on a put spread', 'how do bull call spreads work', 'what happens if the short leg of my spread is assigned', or wants a defined-risk alternative to a single option."
license: MIT
---

# Vertical Spreads Explained: Debit and Credit Spreads

A vertical spread is one bought option and one sold option of the same type (both calls or both puts), same underlying, same expiry, different strikes. The second leg caps both the best and worst outcome. Spreads are often a learner's first step into multi-leg positions because the risk is defined at expiry. "Defined" does not mean small, and the short leg brings assignment risk with it. This skill makes all four spreads concrete.

## First collect

- Which spread, both strikes, both premiums (use mids for learning, bid and ask for realistic costs), the expiry and the multiplier.
- Whether the options are American or European style and physically or cash settled. This decides what early assignment and expiry can do to the position.
- The user's view: direction, and whether they expect a big or small move.

## The four spreads

| Spread | Legs | Paid or received | Wins when price |
|---|---|---|---|
| Bull call (debit) | Buy lower call, sell higher call | Pays | Rises |
| Bear put (debit) | Buy higher put, sell lower put | Pays | Falls |
| Bull put (credit) | Sell higher put, buy lower put | Receives | Stays up or rises |
| Bear call (credit) | Sell lower call, buy higher call | Receives | Stays down or falls |

## Formulas at expiry

```text
width = higher strike - lower strike

debit spread:   max loss = debit paid
                max gain = width - debit
credit spread:  max gain = credit received
                max loss = width - credit

bull call breakeven = lower strike + debit
bear put breakeven  = higher strike - debit
bull put breakeven  = higher strike - credit
bear call breakeven = lower strike + credit
```

Multiply per-unit results by multiplier and contracts. Add fees for both legs, on entry and again on exit if closed.

## Worked example: bull put credit spread

Hypothetical: stock at 105. Sell 100 put at 2.10, buy 95 put at 0.90, multiplier 100.

```text
credit    = 2.10 - 0.90 = 1.20 -> 120 per spread
width     = 5
max loss  = 5 - 1.20 = 3.80 -> 380 per spread
breakeven = 100 - 1.20 = 98.80
```

The user risks 380 to make 120. Ask them what has to happen for each outcome and how often the smaller win would need to repeat to cover one full loss. (Just over three wins per loss to break even, before fees.) This framing matters more than any "probability of profit" figure shown on a platform.

## Width and strike trade-offs

- Wider spreads have larger maximum gains and losses. Size by the maximum loss in money, not by the number of spreads.
- Credit spreads placed far out of the money collect little and risk a lot relative to the credit. They lose less often but lose more when they do.
- Debit spreads near the money cost more but need a smaller move.

Have the user build two versions of the same idea with different widths and compare maximum loss, maximum gain and breakeven side by side.

## Risks the formulas hide

- **Early assignment on the short leg.** With American-style options, the short leg can be assigned before expiry, most often when deep in the money with little time value, or a short call just before an ex-dividend date. The account then holds a stock position plus the remaining long option. The long leg still protects at expiry, but the account may need margin or cash in the meantime and may face a margin call. Ask the user to read their broker's policy.
- **Pin risk at expiry.** If the underlying closes near the short strike, the user may not know until after the close whether they will be assigned. If the short leg is assigned and the long leg expires out of the money, the user holds shares or a short share position until the next trading day, often over a weekend, with no protection. See expiration-day-checklist.
- **Legging.** Entering or exiting the two legs as separate orders exposes the user to price moves between fills. Many platforms offer a single spread order; check how it works on theirs.
- **Gaps through both strikes.** The maximum loss at expiry is fixed, but before expiry a sharp move can show the full loss on screen quickly.
- **Closing costs.** Spreads near the maximum value can be expensive to close because of two bid-ask spreads.

## Learner checks

Ask the user to answer for their own spread:

1. Is it a debit or a credit spread, and which way does it profit?
2. Maximum gain and maximum loss in money, including fees.
3. Breakeven at expiry.
4. What happens to the account if the short leg is assigned two weeks before expiry?
5. What will they do if the price sits right on the short strike on the last day?

Confirm one answer by building the spread in payoff-diagram-builder.

## Boundaries

The agent explains spreads and checks numbers. It does not choose strikes, widths or sizes, and does not place, adjust or close any position. Defined-risk spreads can still lose their full maximum loss, often quickly. Margin and approval rules differ by broker and country; the user should check them and consider advice from a licensed professional.
