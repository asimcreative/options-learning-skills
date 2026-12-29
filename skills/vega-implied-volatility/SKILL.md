---
name: vega-implied-volatility
description: "Teaches implied volatility and vega: what implied volatility measures, how to turn it into a rough expected move, how vega sizes the effect of a volatility change on a premium, and why premiums often drop after earnings or other scheduled news (volatility crush). Use when someone asks \"what is implied volatility\", \"what is vega\", \"IV crush\", \"why did my option drop after earnings\", \"is IV high right now\", \"expected move from options\", or compares implied with historical volatility."
license: MIT
---

# Vega and Implied Volatility

Implied volatility is the market's price for movement. It is not a forecast that will come true; it is the number that, fed into a pricing model, matches what people are paying for the option today. Vega tells you how much the option's price changes if that number moves by one point. Together they explain the most common beginner shock in options: being right about direction and still losing money.

## Information to gather

- The option, its implied volatility (IV) and vega from the platform, with the date.
- Days to expiry.
- Any scheduled event before expiry: an earnings report, a central bank decision, a product launch, a court ruling. Ask the user to check the company's investor relations page or an official calendar for dates rather than relying on memory.
- Whether the platform shows an IV rank or percentile, and how it defines it. Definitions differ.

## What implied volatility means

IV is quoted as an annualised percentage. A rough rule turns it into a one standard deviation move over a period, under the model's assumptions:

```text
expected move ~ price x IV x sqrt(days / 365)
```

Hypothetical: underlying at 200, IV of 30%, 30 days left. 200 x 0.30 x sqrt(30/365) = 200 x 0.30 x 0.287 = about 17. The options market is pricing a typical move of about 17 either way by expiry. Some platforms use trading days (often 252) instead of 365; the answer shifts slightly.

Teach the limits clearly: real returns have fatter tails than this model, a "one standard deviation" range is breached regularly, and IV is a price that includes fear and demand, not only expected movement.

## Implied versus historical volatility

- **Historical (realised) volatility** measures how much the underlying actually moved over a past window.
- **Implied volatility** is what option prices assume for the future.

When implied is above recent realised, options are priced for more movement than has been happening, and the reverse. That gap is information, not a signal to trade. Events, regime changes and supply and demand for options all explain it.

## Vega in plain words

Vega is the change in option price for a one percentage point change in IV. Hypothetical: a call priced 5.00 with vega 0.20 and IV 40%.

- IV rises to 45%: price rises by about 5 x 0.20 = 1.00, to about 6.00.
- IV falls to 30%: price falls by about 10 x 0.20 = 2.00, to about 3.00.

Patterns to confirm on a chain:

- Vega is largest for at-the-money options.
- Longer-dated options have more vega than short-dated ones: a point of IV over a year matters more than over a week.
- Bought options have positive vega; sold options have negative vega.

## Volatility crush after events

Before a scheduled event, IV on near-dated options is often raised, because the event could move the price a lot. After the news is out, that uncertainty is gone and IV usually falls back. The premium falls with it.

Worked example, hypothetical numbers:

```text
before earnings: stock 100, 100 call at 6.00, IV 70%, vega 0.10
after earnings:  stock 104, IV 35%
delta effect:    about +0.52 x 4 = +2.08
vega effect:     about -35 x 0.10 = -3.50
rough new price: 6.00 + 2.08 - 3.50 = about 4.58
```

The stock rose 4% and the call lost about a quarter of its value. The market had priced a move larger than the one that happened. The estimate is rough because delta and vega both shift during the change; it is meant to show which force was bigger.

Ask the user, before any event trade they are studying: what move is priced in, and what happens to their position if the move is smaller than that?

## Skew, briefly

IV is not the same across strikes. In many equity markets, out-of-the-money puts carry higher IV than out-of-the-money calls, reflecting demand for crash protection. Other markets show different shapes. Teach the user to plot IV against strike for one expiry and describe the shape, rather than assuming one.

## Mistakes to watch for

- Calling an option "cheap" because the premium is a small number. Compare IV, not price.
- Treating IV rank as a reason to sell. High IV often exists because the risk is real.
- Forgetting that a spread's vega is the sum of its legs, which can be small or even the opposite sign to the user's guess.
- Reading the expected move as a range the price will stay inside.

## Boundaries

The agent explains volatility and runs the arithmetic. It does not say whether volatility is too high or too low and does not suggest event trades. Option prices around events can change very fast, and losses can be total for buyers and large for sellers. Encourage the user to confirm decisions with a licensed professional.
