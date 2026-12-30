---
name: assignment-and-exercise
description: "Explains how option exercise and assignment work: who can exercise and when, how assignment is allocated to sellers, automatic exercise at expiration, early assignment and the dividend case, cash versus physical settlement, and what the account looks like the next morning. Use when someone asks 'what happens if my option is assigned', 'can I be assigned early', 'why was my short call assigned before the dividend', 'what does exercising an option mean', 'do I need cash to exercise', 'I woke up with 100 shares I did not buy', or holds options that could be exercised."
license: MIT
---

# Option Assignment and Exercise Explained

Exercise is the option holder using the right. Assignment is the seller being told to fulfil the obligation. Most learners study prices and payoffs and only meet assignment when it happens to them, usually with a surprise share position and sometimes a margin call. This skill explains the plumbing in advance, so the learner knows what can happen and what to check with their own broker.

## Things to confirm with the user

- Exercise style of the contract: American (any business day until expiry) or European (only at expiry). Read it from the contract specification.
- Settlement: physical (shares or futures change hands) or cash (only money changes hands).
- Their broker's exercise and assignment policy page: cut-off times for exercise instructions, how expiring in-the-money options are handled, fees, and what happens if the account cannot afford the resulting position. These policies differ between brokers and change over time, so the agent should not describe a specific broker's rules from memory.
- Which positions in their account could be exercised or assigned in the next few weeks.

## How it flows (physically settled stock option)

1. A holder of a long option sends an exercise instruction through their broker before the cut-off.
2. The clearing house, which stands between buyers and sellers, takes the exercise and allocates it to a broker with a matching short position.
3. That broker allocates it to one of its customers who are short that contract. Brokers describe their allocation method in their policies; a common approach is random selection.
4. Shares and cash move at the strike price. For a call: the holder pays strike x multiplier and receives shares; the assigned seller delivers shares and receives the cash. For a put: the holder delivers shares and receives cash; the assigned seller pays and receives shares.

The assigned seller usually finds out after the fact, often the next morning. There is no warning beforehand.

## At expiry

In many markets, options that finish in the money by at least a small threshold are exercised automatically unless the holder instructs otherwise. The exact threshold and process are set by the clearing house and the broker, so the user must check both. Consequences:

- A long call that expires slightly in the money can become a purchase of shares costing the full strike x multiplier. If the account lacks the cash, the broker may close positions or charge for the shortfall.
- A short option that expires slightly in the money is likely to be assigned.
- After-hours news can move the underlying after the last trading moment but before exercise decisions are final. An option that looked out of the money at the close can still be exercised.

See expiration-day-checklist for what to do in the final days.

## Early assignment

With American-style options, the holder can exercise any time. Holders usually do not, because selling the option keeps its time value while exercising throws it away. Early exercise becomes more likely when:

- **The option is deep in the money with almost no time value left.** There is little to lose by exercising.
- **A call is in the money just before an ex-dividend date.** Exercising lets the holder own the shares in time to get the dividend. This tends to make sense for the holder when the dividend is larger than the call's remaining time value. A short call seller in that position should expect a real chance of being assigned on exercises made just before the ex-date, with the notice usually seen the next morning. The exact last day to exercise and still receive the dividend depends on the market's settlement cycle, so ask the user to confirm it with the broker rather than assuming.
- **A put is deep in the money and interest earned on the strike proceeds outweighs the remaining time value.**

Teach the learner to check for each short American-style option: time value left (see option-premium-breakdown) and the next ex-dividend date, from an official company source.

## Cash settlement

Cash-settled options, common for many index products, pay the in-the-money amount in money at settlement. No shares move. Learners should know:

- The settlement value may be based on a special opening or closing price calculation, not the last traded index level. Read the product specification.
- European-style products cannot be assigned early, but a short position that settles in the money at expiry still means a cash debit, which can be large.

## What the account may look like after assignment

Work through with the user, using their positions:

| Position assigned | What lands in the account |
|---|---|
| Covered call | Shares removed, cash at the strike added, premium kept |
| Naked call | Short share position, which may carry borrowing costs and dividend obligations |
| Cash-secured put | Shares added, cash at the strike removed |
| Short leg of a spread | Shares (long or short) plus the remaining long option, possibly a margin call until resolved |

Ask the user what they would do on each morning. The agent explains the choices (close, hold, exercise the long leg where allowed, ask the broker) and leaves the decision and any order to the user.

## Fees and taxes

Brokers may charge for exercise and assignment. Assignment can create a taxable sale or purchase, and the treatment of the premium can depend on whether the option was assigned, closed or expired. These rules depend on country and account type; send the user to the broker's fee schedule and official tax guidance or a tax professional.

## Learner checks

1. Can the user name each of their short options that could be assigned early, and why?
2. Do they know their broker's exercise cut-off time and automatic exercise rule?
3. For each, what exact share and cash change would assignment cause, and can the account cover it?

## Boundaries

The agent explains the process. It never sends exercise instructions, "do not exercise" instructions or orders. The user must contact their broker for anything that changes the account. Assignment can create positions larger than the user intended; checking with the broker and a licensed professional is wise before holding positions into expiry.
