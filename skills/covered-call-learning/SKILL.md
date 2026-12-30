---
name: covered-call-learning
description: "Teaches the covered call from the ground up: owning shares and selling a call against them, what the premium pays for, the capped upside, the full downside that remains, assignment, dividends, rolling, and comparing strikes in a written table. Use when someone asks 'how do covered calls work', 'is selling covered calls safe', 'covered call income', 'what happens if my covered call gets assigned', 'covered call vs just holding the stock', 'should I roll my covered call', or wants to study writing calls on stock they own."
license: MIT
---

# Covered Calls Explained

A covered call is owning the underlying shares and selling a call option on them. The seller gets paid a premium now and in return agrees to sell the shares at the strike if assigned. It is often described as an "income" strategy. That word hides the trade: the seller gives up gains above the strike and keeps nearly all the losses below. This skill makes the trade visible with numbers before the user thinks about doing it.

## Questions to ask first

- Does the user already own the shares, and how many? A covered call needs the full share count the contract covers (often 100 per contract, but check the multiplier).
- What did they pay for the shares, and would they be content to sell at the strike? If the honest answer is "no, I never want to sell these", a covered call conflicts with that goal.
- Where are they, and what account type? Assignment can trigger a taxable sale, and tax treatment of option premiums differs by country and account. Tell them to check with a tax professional or the official tax authority guidance.
- Are there dividends expected before expiry? This changes assignment risk.

## The position at expiry

Hypothetical: owns 100 shares bought at 50. Sells one 55 call for 1.50, 45 days out.

```text
breakeven     = 50 - 1.50 = 48.50
max gain      = (55 - 50) + 1.50 = 6.50 per share = 650
max loss      = 48.50 per share if the shares go to zero = 4,850
```

| Price at expiry | Shares only | Covered call |
|---|---|---|
| 30 | -2,000 | -1,850 |
| 45 | -500 | -350 |
| 50 | 0 | +150 |
| 55 | +500 | +650 |
| 65 | +1,500 | +650 |
| 80 | +3,000 | +650 |

What the table shows:

- Below the strike, the covered call does a little better than shares alone, by the premium.
- Above the strike, gains stop. At 80 the user keeps 650 instead of 3,000.
- The downside is almost the same as holding shares. The premium is a small cushion, not protection.

Build the user's own table with payoff-diagram-builder using a stock leg and a short call leg.

## Choosing a strike: the trade-off

Compare at least three strikes for one expiry. For each, write down premium, maximum gain, breakeven and the price at which the shares would be called away. Higher strikes pay less but leave more room to rise. Lower strikes pay more but cap gains sooner and make assignment more likely. A strike below the purchase price can lock in a loss on the shares if assigned; point this out every time.

## Assignment

- The call buyer can exercise American-style calls before expiry. Early assignment is most likely when the call is in the money and its time value is small, and especially just before an ex-dividend date, when the dividend is larger than the call's remaining time value.
- If assigned, the shares are sold at the strike. The seller keeps the premium. Any dividend paid after the shares leave goes to the new owner.
- At expiry, a call that finishes in the money is commonly exercised by the clearing and broker process. Ask the user to read their broker's rules.

See assignment-and-exercise for the full mechanics.

## Managing before expiry

Explain the choices the user will face, without choosing for them:

- **Let it expire** if out of the money at expiry. The premium is kept and the shares remain.
- **Buy the call back** to close it, at a profit or a loss. Buying back after the shares rose sharply often costs more than the premium received.
- **Roll**: buy back the current call and sell another with a later expiry or different strike. A roll is two trades and should be judged as a new decision, not as "fixing" the old one.

## Traps worth naming

- Calling the premium "free money". It is payment for giving away upside.
- Selling calls on shares the user would be upset to lose, then buying back at a loss again and again after rallies.
- Holding a falling stock because "the calls are paying me". The premium rarely covers a large drop.
- Forgetting that selling a call on shares held in a margin account may involve other rules. Check with the broker.
- Selling more calls than the shares cover. The extra calls are uncovered, with unlimited loss. See naked-option-selling-risks.

## Check the learner understands

1. At what price do gains stop, and what is the maximum gain in money?
2. What is the loss if the shares fall by half?
3. What happens to the shares, the premium and future dividends if assigned early?

## Boundaries

The agent teaches and builds tables. It does not recommend selling calls on any holding and does not place trades. A covered call keeps most of the risk of owning the shares. Tax and account rules vary; the user should confirm with a licensed financial or tax professional before acting.
