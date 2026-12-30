---
name: expiration-day-checklist
description: "Runs a step-by-step review of every option position in the days before expiration: which legs are in, near or out of the money, what automatic exercise and assignment would do to the account, pin risk on short strikes, cash and margin needs, and a written decision for each leg. Use when someone says 'my options expire Friday', 'what happens when options expire', 'should I close my option before expiration', 'what is pin risk', 'expiring options checklist', 'what if my option is just in the money at the close', or holds options close to expiry."
license: MIT
---

# Options Expiration Day Checklist

The last days before expiry compress many risks into a short window: fast time decay, large gamma, assignment decisions and after-hours moves. Most bad expiry surprises come from not deciding in advance. This skill walks the user through every expiring leg and ends with a written plan for each. The agent prepares the plan; the user makes every decision and places any order.

## When to run it

Start a few trading days before expiry, and run it again on the final day. Ask the user for:

- A list of every option position expiring this cycle: underlying, call or put, long or short, strike, contracts, multiplier.
- Exercise style and settlement for each product.
- Their broker's expiry rules: last trading time for these options, cut-off for exercise or do-not-exercise instructions, automatic exercise threshold, and whether the broker closes positions it considers risky before expiry. These differ between brokers. Have the user read the policy page rather than relying on memory.
- Cash and margin available.

## Step 1: Sort every leg

Fill in one row per leg:

```text
leg | long/short | strike | underlying now | distance from strike | ITM/near/OTM | time value left
```

Use "near" for anything close enough that a normal day's move could flip it. The user decides what counts as close for that underlying, using recent daily ranges.

## Step 2: What happens if nothing is done

For each leg, write down the default outcome:

- **Long, OTM at expiry:** expires worthless. Premium lost.
- **Long, ITM at expiry:** likely exercised automatically under many broker rules. Physically settled: shares bought or sold at the strike. Cash settled: in-the-money amount paid.
- **Short, OTM at expiry:** expires. Premium kept.
- **Short, ITM at expiry:** likely assigned. Shares delivered or received at the strike, or cash paid.
- **Near the money:** uncertain until after the close. This is pin risk.

Then translate each physically settled outcome into money: strike x multiplier x contracts. Ask: can the account pay for or hold the resulting share position on the next trading day, including any margin it needs?

## Step 3: Pin risk on spreads and short options

Pin risk is not knowing, at the close, whether a short option will be assigned. It matters most when:

- A short leg is near the money and its protective long leg is out of the money. If the short is assigned and the long expires, the user wakes up with unhedged shares.
- The underlying can still move after the last trading moment, for example on after-hours news, while exercise decisions are still open.
- A weekend or holiday follows, so the unhedged position sits through days without the chance to trade.

Ask the user how they would feel holding the worst-case share position over the weekend. If the answer is "not fine", the plan for that leg should not be "wait and see".

## Step 4: The choices for each leg

Explain the choices for each leg. The agent does not choose.

| Choice | What it does | Cost to think about |
|---|---|---|
| Close before the last trading time | Removes the exercise and assignment question | Bid-ask spread and fees, may be wide in the final hours |
| Let it expire | Accepts the default outcome from Step 2 | The account must be able to handle it |
| Roll | Closes this leg and opens a new one in a later expiry | A new trade with its own risk, not a way to undo a loss |
| Instruct the broker (exercise or do not exercise) | Changes the default for a long option | Only by the broker's cut-off, and only through the broker |

For cheap short options far out of the money, some traders buy them back for a small amount rather than carry the tail risk into expiry. Present it as one consideration, not a rule.

## Step 5: Write the plan

For each leg, one line:

```text
leg | decision | by what time | what would change the decision | who places the order (the user)
```

Then a short list of numbers to watch on the final day: the underlying price relative to each near strike, and the time of the broker's cut-offs.

## Step 6: The morning after

Ask the user to check their account statement after expiry:

- Which options expired, were exercised or were assigned.
- Any share positions created, and whether margin is now needed.
- Fees charged.
- Any position that does not match the plan. If something looks wrong, they should contact the broker promptly.

## Common expiry mistakes

- Assuming an option slightly out of the money at the close cannot be exercised.
- Holding a long call into expiry without the cash to buy the shares.
- Closing only the long leg of a spread and leaving the short leg naked.
- Forgetting that the last trading time for some products differs from the normal market close. Check the product specification.

## Boundaries

The agent organises information and explains outcomes. It does not place, close, roll or exercise anything, and it does not send instructions to the broker. The user should confirm every decision against their broker's policy and get licensed professional advice if they are unsure.
