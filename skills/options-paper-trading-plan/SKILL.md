---
name: options-paper-trading-plan
description: "Sets up a structured practice period with simulated options trades: a written practice plan, a trading journal with Greeks and reasons at entry, realistic fills at bid and ask, weekly reviews, and conditions the learner sets for themselves before considering real money. Use when someone says 'I want to practice options first', 'paper trading options', 'options simulator', 'how do I practise options without losing money', 'options trading journal template', or wants a learning routine with simulated trades."
license: MIT
---

# Options Paper Trading Plan and Journal

Paper trading lets a learner make every options mistake once, at no cost. It only works if the practice is honest: realistic prices, written reasons, and a review that looks at the process, not just the score. This skill builds that routine. It is for learning mechanics and habits, not for proving that a method makes money.

## Set up together

Ask the user:

- Which simulator or paper account they will use, or whether they will log trades by hand from live chains. Many brokers offer a paper mode; fills and data in it may differ from real trading, so ask them to read its help page.
- Which concepts they want to practise: reading chains, long options, covered calls, cash-secured puts, spreads, expiry handling.
- A pretend account size close to what they might really use one day. Practising with a huge fake balance teaches bad sizing.
- How long the practice will run and how often they will review. A fixed period with a review each week works well.

## The practice plan

Help the user write a one-page plan in their own words:

```text
Practice period:       start date to end date
Pretend account size:  ...
Concepts this period:  e.g. long calls and bull call spreads only
Max loss per trade:    a fixed money amount the user chooses
Max open positions:    ...
Products allowed:      underlyings with liquid chains the user names
Not allowed:           e.g. uncovered short options, holding through earnings
Review day:            ...
```

Keep the first period narrow. One or two strategies, learned well, beat ten tried once.

## Make fills realistic

Paper fills are often kinder than real ones. Ask the user to record:

- Entry at the ask when buying and the bid when selling, unless they practised placing a limit and would realistically have been filled.
- Fees per contract from their real broker's fee schedule.
- Assignment and exercise as their broker would handle it. If the simulator does not model early assignment, the user should check each short option daily and record an assignment if one would have been likely (deep in the money, little time value, or a short call before an ex-dividend date).

## The trade log

One row per trade, filled at entry and at exit.

```text
date in | underlying | structure | legs (strikes, expiry) | debit/credit | max loss | max gain | breakeven
delta | theta | vega | IV at entry | event before expiry? | reason in one sentence | exit plan
date out | exit price | result | what moved it most (price, time, IV) | rule followed? | lesson
```

The "what moved it most" column is the most valuable one. It teaches the learner to separate direction, decay and volatility effects. Use delta-explained, theta-time-decay and vega-implied-volatility to work it out.

## Weekly review

Ask these questions every review:

1. Did every trade have a written maximum loss before entry? Was it respected?
2. Were fills recorded honestly?
3. Which trades lost money because of time decay or a fall in implied volatility, not direction?
4. Were any rules broken? Why?
5. What one thing will change next week?

Score the process, not the profit. A rule-following week with a loss is a better week than a lucky win that broke the plan.

## Before any real money

The agent does not decide when the user is ready. Help the user write their own conditions in advance, for example: completed the practice period, logged every trade, can explain the maximum loss and assignment outcome of each structure without help, followed the plan in most trades. Then point out the honest differences between paper and real trading:

- Real fills on thin contracts are worse.
- Real losses feel different and change behaviour.
- A good paper result over a short period says little about future results.

Suggest the user reads their broker's options risk disclosure and talks with a licensed professional before trading real money.

## Traps

- Resetting the paper account after a big loss instead of studying it.
- Trading far more often than the user would with real money.
- Trying every strategy at once.
- Taking paper profits as evidence a method works.

## Boundaries

The agent helps plan, log and review simulated trades. It does not place trades in any account, real or simulated; the user enters every trade. It never moves money. Practice results do not predict real results, and real options trading can lose money quickly.
