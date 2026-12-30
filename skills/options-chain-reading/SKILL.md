---
name: options-chain-reading
description: "Walks a learner through an options chain column by column (bid, ask, last, mark, volume, open interest, implied volatility and the Greeks), then judges liquidity and the real money cost of crossing the bid-ask spread. Use when someone asks 'how do I read an option chain', 'what is open interest', 'volume vs open interest', 'bid ask spread on options', 'why did my option order not fill', 'what does mark price mean', or pastes a chain screenshot and wants it explained."
license: MIT
---

# How to Read an Options Chain

An option chain is a table of every listed contract for one underlying, grouped by expiry. It packs a lot onto one screen and most platforms lay it out differently. This skill teaches a learner to read any chain in a fixed order and to spot contracts that are expensive to trade simply because few people trade them.

## Get the right screen first

Ask the user to share, as text or a screenshot:

- The underlying and its current price.
- One expiry date only. Chains with many expiries open at once are hard to teach from.
- The column headers exactly as their platform shows them. Names differ: "mark", "mid" and "theo" can mean similar or different things depending on the platform, so confirm in the platform's help page.
- Whether the data is live or delayed. Many free feeds are delayed; teaching from stale quotes leads to wrong conclusions.

## Layout

Most chains put calls on the left, puts on the right, and strikes down the middle. Some show calls and puts in separate tabs. Many shade in-the-money rows. Ask the user which side is which on their screen before reading numbers.

## Columns in reading order

1. **Strike.** Find the row nearest the underlying price. That is the at-the-money area; most learning starts there.
2. **Bid.** The best price someone is currently willing to pay. If you sell at market, this is roughly what you get.
3. **Ask.** The best price someone is currently willing to sell at. If you buy at market, this is roughly what you pay.
4. **Spread.** Ask minus bid. This is a cost paid on the way in and again on the way out.
5. **Mark or mid.** Usually the midpoint of bid and ask. It is a reference, not a price you are promised.
6. **Last.** The price of the most recent trade. It may be hours old. Do not value a position from it.
7. **Volume.** Contracts traded today. Resets each session.
8. **Open interest.** Contracts still open at the end of the previous session. It is commonly updated once a day, so it does not move during the session.
9. **Implied volatility.** The volatility figure that makes a pricing model match the option's price. Teach it in vega-implied-volatility.
10. **Greeks.** Delta, gamma, theta, vega, shown by some platforms. Each has its own skill here.

## Judge liquidity

Have the user look at three things for the contract they are curious about:

- **Spread as a share of the mid.** Hypothetical: bid 1.00, ask 1.20, mid 1.10. The spread is 0.20, about 18% of the mid. Buying at the ask and selling straight back at the bid would lose 0.20 per unit, or 20 per contract with a multiplier of 100, before fees. Compare a contract with bid 4.95 and ask 5.00: the spread is about 1% of the mid.
- **Open interest and volume.** Both near zero suggests few others trade it. Wide spreads and partial fills are likely, and exiting in a hurry may be costly.
- **Distance from the money and time to expiry.** Far out-of-the-money strikes and far-off expiries often have thinner markets.

There is no single threshold for "liquid enough". It depends on the size the user plans to trade and the underlying. Teach the user to calculate the round-trip spread cost in money and decide whether they would accept it.

## Placing orders on thin contracts (teaching only)

Explain why many experienced traders use limit orders on options rather than market orders: a market order on a wide spread can fill far from the mid. A common learning approach is to place a limit near the mid and adjust in small steps. The agent explains this; it does not place or change any order. Order types and how they behave around the open and close vary by broker, so tell the user to read their broker's order type guide.

## Common misreadings

- Treating "last" as the current price.
- Reading a rise in volume as buying. Every trade has a buyer and a seller. Volume says activity happened, not which way.
- Reading high open interest as a signal of where price "must" go. It shows open contracts, not a forecast.
- Comparing implied volatility across different expiries as if they were the same thing. Each expiry has its own level.
- Forgetting the multiplier when reading the spread: 0.10 wide is 10 per contract on a 100 multiplier.

## Practice exercise

Ask the user to pick one expiry and fill in this table for three strikes: one in, one at and one out of the money.

```text
strike | side | bid | ask | spread | spread % of mid | volume | open interest | IV
```

Then ask: which contract is cheapest to get in and out of, and how much would one round trip cost in money? If their answer matches the arithmetic, they can read a chain. Suggest payoff-diagram-builder next to see what one of these contracts pays at expiry.

## Boundaries

The agent explains the screen. It does not tell the user which contract to trade. All examples here are hypothetical; trading options carries a real risk of losing money.
