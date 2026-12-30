---
name: option-contract-basics
description: "Explains options for beginners in plain words: what a call option and a put option are, buyer versus seller, strike price, expiration date, premium, the contract multiplier, American versus European style and cash versus physical settlement, checked against the user's real contract specification. Use when someone asks 'what is a call option', 'what is a put option', 'options trading for beginners', 'what is a strike price', 'how many shares is one option contract', 'American vs European options', or is starting to learn options from zero."
license: MIT
---

# Options Basics: What an Option Contract Is

An option is a contract between two sides. The buyer pays money now for a right. The seller takes that money and accepts an obligation. Almost every beginner mistake in options comes from mixing up which side holds the right and which side holds the duty. This skill teaches the parts of one contract, checked against the real specification of the contract the user is looking at, before any strategy talk begins.

## Start by finding out

- What the user already knows. Ask them to explain a call in their own words. Their answer shows where to begin.
- Which market and which underlying they care about: a single stock, an index, a fund, a future or a currency. Contract details differ a lot between these.
- Which country and broker. Exchanges publish contract specifications, and rules on who may trade options differ by country. Do not describe local rules from memory; send the user to the exchange page and the broker's options page.
- Whether they hold an account with options enabled already. If yes, slow down and make sure they understand obligations before anything else.

## The four positions

Teach these as a grid, because every strategy is built from them.

| Position | Pays or receives premium | Right or obligation | Profits at expiry when |
|---|---|---|---|
| Long call (buy a call) | Pays | Right to buy the underlying at the strike | Price ends above strike plus premium |
| Short call (sell a call) | Receives | Must sell at the strike if assigned | Price ends below strike plus premium (keeps all of it at or below the strike) |
| Long put (buy a put) | Pays | Right to sell the underlying at the strike | Price ends below strike minus premium |
| Short put (sell a put) | Receives | Must buy at the strike if assigned | Price ends above strike minus premium (keeps all of it at or above the strike) |

A useful sentence to check understanding: "The buyer chooses. The seller waits to be told." If the user can say who chooses in each row, they have the core idea.

## Parts of a contract

- **Underlying.** What the option is on. For a stock option, the shares. For an index option, often a cash amount based on the index level.
- **Strike.** The fixed price at which the underlying changes hands if the option is exercised.
- **Expiry.** The last day the option exists. Ask the user to find the exact last trading time and the exercise cut-off in the broker's help pages, because the last trading moment and the exercise deadline can differ.
- **Premium.** The price of the option, quoted per unit of the underlying in most markets.
- **Multiplier.** How many units one contract covers. Many listed stock options cover 100 shares, but this is not universal: mini contracts, index contracts, futures options and contracts adjusted after a split or merger use other sizes. Always read the multiplier from the contract specification or the option chain details.
- **Exercise style.** American style can be exercised on any business day up to expiry. European style can be exercised only at expiry. Style is set per product, not per broker. Note the names are about the exercise rule, not the place: many European exchanges list American-style options, and many US index options are European style.
- **Settlement.** Physical settlement delivers the underlying (shares change hands). Cash settlement pays the difference in money. Ask the user which one their contract uses, since it changes what lands in the account after expiry.

## Turning a quote into money

The premium on screen is almost always per unit. The money paid is:

```text
cost = premium x multiplier x number_of_contracts + fees
```

Hypothetical example: a call quoted at 2.40 with a multiplier of 100. One contract costs 2.40 x 100 = 240 plus fees. Five contracts cost 1,200 plus fees. Beginners who read 2.40 as the full price buy a position a hundred times larger than they meant to. Make the user say the money amount out loud before going further.

The same multiplier applies to the obligation side. Selling one put with a strike of 50 and a multiplier of 100 means the seller may have to buy 100 shares for 5,000. The premium received is small next to that.

## Reading an option symbol

Brokers show contracts as a string such as underlying, expiry date, C or P, and strike. Formats differ between brokers and countries. Ask the user to paste the exact symbol and the contract details panel, then walk through each field with them. Do not guess at a field you cannot read; ask.

## Traps to name early

- **Thinking an option is a share.** An option has a fixed life. When it ends, it is worth only what it is in the money, or nothing.
- **Mixing up the right and the duty.** Selling a put is a promise to buy. Selling a call is a promise to sell, or to deliver shares you may not own.
- **Ignoring the multiplier** after a corporate action. Adjusted contracts can deliver odd share counts or extra cash. The details panel will show it.
- **Believing a small premium means small risk.** For buyers the loss is capped at the premium. For sellers it is not, and the skill naked-option-selling-risks covers why.

## Check understanding before moving on

Ask the user to answer these with their own contract:

1. Who has the right and who has the obligation?
2. How much money changes hands for one contract today?
3. If exercised, how many units of the underlying change hands, and at what total price?
4. On what date and time does the contract stop existing?
5. Is it American or European style, and cash or physically settled?

If any answer is shaky, revisit that part. Then suggest option-premium-breakdown to learn what the premium is made of, or payoff-diagram-builder to see the result at expiry.

## What the agent does not do

The agent teaches and checks arithmetic. It does not recommend a contract, a strike or a trade, and it does not place orders. Options can lose all the money paid, and selling options can lose much more. Suggest the user read the options risk disclosure their broker provides and speak with a licensed adviser before trading real money.
