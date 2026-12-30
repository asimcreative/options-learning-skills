---
name: option-premium-breakdown
description: "Splits an option's price into intrinsic value and time (extrinsic) value, labels it in the money, at the money or out of the money, and explains what moves the premium: the underlying price, time left, implied volatility, interest rates and dividends. Use when someone asks 'how are options priced', 'why is this option so expensive', 'what is intrinsic value', 'what is extrinsic value', 'what does out of the money mean', 'why did my option lose value when the stock went up', or wants to understand a premium before the Greeks."
license: MIT
---

# Option Premium: Intrinsic Value and Time Value

Every option price has two parts. One part is what the option would be worth if it were exercised this second. The other is what buyers pay for the chance of more. Seeing these two parts on a real quote explains most surprises beginners have, such as a call that loses money on a day the stock rises.

## Gather a live example

Ask the user for one real or realistic quote. You need:

- Underlying price right now.
- Call or put, strike, expiry date.
- Bid and ask of the option (use the midpoint for teaching, and say so).
- Days left to expiry.
- Implied volatility shown on the chain, if the platform shows it.
- Any dividend expected before expiry, for stock options.

If the user has no quote, build a hypothetical one and label every number as made up.

## Intrinsic value

Intrinsic value is the amount the option is in the money. It cannot be negative.

```text
call intrinsic = max(0, underlying - strike)
put intrinsic  = max(0, strike - underlying)
```

- **In the money (ITM):** intrinsic value above zero.
- **At the money (ATM):** strike at or very near the underlying price.
- **Out of the money (OTM):** intrinsic value of zero. The whole premium is time value.

## Time value

Time value, also called extrinsic value, is the rest:

```text
time value = premium - intrinsic value
```

It is the price of possibility: the chance the option ends further in the money before it expires. At expiry, time value is zero and the option is worth only its intrinsic value.

## Worked example

Hypothetical stock at 105. Midpoint prices for the same expiry, 30 days out:

| Option | Premium | Intrinsic | Time value | Label |
|---|---|---|---|---|
| 95 call | 10.80 | 10.00 | 0.80 | ITM |
| 105 call | 3.60 | 0.00 (at the strike) | 3.60 | ATM |
| 115 call | 0.70 | 0.00 | 0.70 | OTM |
| 115 put | 10.40 | 10.00 | 0.40 | ITM |

Points to draw out with the user:

- Time value is largest near the money. Deep ITM and far OTM options carry less, because the outcome is less in doubt.
- The OTM call is cheap in money but is entirely time value. If the stock stays at 105 until expiry, the holder loses all of it.
- The 95 call buyer pays 0.80 per share for the chance of more, on top of the 10.00 that is already "real".
- The 115 call and the 115 put share a strike, so their time values are close (0.70 and 0.40). The small gap comes from interest on the strike, which is put-call parity at work; see the section on it below.

## What moves the premium

Explain each driver with direction, not formulas. The Greeks skills give the size of each effect.

- **Underlying price.** Calls gain as it rises, puts gain as it falls. See delta-explained.
- **Time left.** Less time, less time value, all else equal. The loss speeds up near expiry for near-the-money options. See theta-time-decay.
- **Implied volatility.** Higher expected movement makes both calls and puts dearer. A drop in implied volatility, common right after an expected event such as an earnings report, can shrink a premium even when the underlying moves the way the holder wanted. See vega-implied-volatility.
- **Interest rates.** Higher rates tend to raise call values a little and lower put values a little. For short-dated options the effect is usually small; it grows with longer expiries. This sensitivity is called rho.
- **Dividends.** An expected dividend before expiry tends to lower call values and raise put values, because the share price is expected to drop by about the dividend on the ex-date.

## The case that confuses people

"The stock went up and my call went down." Walk through the likely reasons in order:

1. The rise was small and a few days passed, so time decay outweighed the gain.
2. Implied volatility fell, often after news came out.
3. The user is looking at the last trade, which may be stale, not the current bid and ask.
4. The spread is wide, so selling now means selling at the bid, well below the midpoint.

Ask the user for the quote at purchase and now, including implied volatility, and show which effect was biggest.

## Calls and puts at the same strike

For European-style options with no dividends, put-call parity links a call and put with the same strike and expiry: call minus put equals the underlying price minus the present value of the strike. Use it only to show that calls and puts are tied together and that one cannot be "cheap" while the other is "fair" without a reason. American style, dividends, borrowing costs and wide spreads make the real relationship looser, so do not use parity to claim a free trade exists.

## Checks before finishing

- Intrinsic plus time value equals the premium used.
- Time value is never negative in the teaching example. If a real quote shows a premium below intrinsic value, explain that it is usually a stale or wide quote, or a deep ITM option with dividend or carry effects, not free money.
- The user can label their own option ITM, ATM or OTM and say how much of its price would vanish if the underlying did not move by expiry.

This skill explains prices. It does not say whether an option is a good buy. Trading decisions belong to the user, ideally after talking with a licensed professional.
