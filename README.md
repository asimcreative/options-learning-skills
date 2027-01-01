# Options Learning Skills: 19 agent skills for learning options trading from zero: calls and puts, the options chain, payoff diagrams, the Greeks, assignment and the real risks of selling

**Options Learning Skills is a free, open-source collection of 19 agent skills for learning options trading as a beginner: how calls and puts work, how to read an options chain, payoff diagrams, the Greeks (delta, gamma, theta and vega), implied volatility, covered calls, cash-secured puts, vertical spreads, assignment and expiration. Each skill is a SKILL.md file that teaches an agent to explain one topic in plain words, with checkable arithmetic, worked examples and questions that test understanding. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/options-learning-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/options-learning-skills/actions/workflows/ci.yml) [![Skills: 19](https://img.shields.io/badge/skills-19-0c6b4e.svg)](#all-19-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/options-learning-skills/)**

If these skills save you time, a ⭐ star on GitHub helps other people find them.

> **Note:** These skills are for education only. They are not financial advice. Options can lose all the money paid, and selling options can lose more than the money in the account. Check your broker's risk disclosure and talk with a licensed professional before trading.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/options-learning-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/options-learning-skills --skill options-study-plan
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/options-learning-skills
/plugin install options-learning-skills@options-learning-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 19 skills

| Skill | What it does |
| --- | --- |
| [assignment-and-exercise](skills/assignment-and-exercise/SKILL.md) | Explains how option exercise and assignment work: who can exercise and when, how assignment is allocated to sellers, automatic exercise at expiration, early assignment and the dividend case, cash versus physical settlement, and what the account looks like the next morning. |
| [buying-calls-and-puts](skills/buying-calls-and-puts/SKILL.md) | Teaches what really happens when you buy a call or buy a put: the three things that must go right (direction, size of move, timing), the breakeven price, choosing strike and expiration as a trade-off, sizing by money at risk, and the protective put as insurance on shares. |
| [cash-secured-put-learning](skills/cash-secured-put-learning/SKILL.md) | Teaches the cash-secured put: selling a put with the full purchase cash set aside, the obligation to buy shares at the strike, breakeven, the real worst case in money, assignment, how it compares with a limit order to buy, and the trap of selling puts on shares you would not want to own. |
| [covered-call-learning](skills/covered-call-learning/SKILL.md) | Teaches the covered call from the ground up: owning shares and selling a call against them, what the premium pays for, the capped upside, the full downside that remains, assignment, dividends, rolling, and comparing strikes in a written table. |
| [delta-explained](skills/delta-explained/SKILL.md) | Teaches option delta in plain words: how much an option's price moves for a small move in the underlying, why calls and puts have opposite signs, how to turn a position into share-equivalent exposure, and why delta is only a rough stand-in for the chance of finishing in the money. |
| [expiration-day-checklist](skills/expiration-day-checklist/SKILL.md) | Runs a step-by-step review of every option position in the days before expiration: which legs are in, near or out of the money, what automatic exercise and assignment would do to the account, pin risk on short strikes, cash and margin needs, and a written decision for each leg. |
| [gamma-explained](skills/gamma-explained/SKILL.md) | Explains option gamma as the speed at which delta changes, why it peaks for at-the-money options close to expiration, why long options gain from it and short options suffer from it, and how to estimate a position's exposure after a larger move. |
| [naked-option-selling-risks](skills/naked-option-selling-risks/SKILL.md) | Explains, with stress tests, why selling options without the shares, cash or a protective option behind them carries large or unlimited loss: overnight gaps, margin that grows as the trade goes wrong, forced liquidation, short squeezes and the small-wins, rare-huge-loss pattern. |
| [option-contract-basics](skills/option-contract-basics/SKILL.md) | Explains options for beginners in plain words: what a call option and a put option are, buyer versus seller, strike price, expiration date, premium, the contract multiplier, American versus European style and cash versus physical settlement, checked against the user's real contract specification. |
| [option-premium-breakdown](skills/option-premium-breakdown/SKILL.md) | Splits an option's price into intrinsic value and time (extrinsic) value, labels it in the money, at the money or out of the money, and explains what moves the premium: the underlying price, time left, implied volatility, interest rates and dividends. |
| [options-chain-reading](skills/options-chain-reading/SKILL.md) | Walks a learner through an options chain column by column (bid, ask, last, mark, volume, open interest, implied volatility and the Greeks), then judges liquidity and the real money cost of crossing the bid-ask spread. |
| [options-paper-trading-plan](skills/options-paper-trading-plan/SKILL.md) | Sets up a structured practice period with simulated options trades: a written practice plan, a trading journal with Greeks and reasons at entry, realistic fills at bid and ask, weekly reviews, and conditions the learner sets for themselves before considering real money. |
| [options-study-plan](skills/options-study-plan/SKILL.md) | Builds a personal step-by-step plan for learning options from zero, ordered so each idea rests on the last: contract basics, premiums, the options chain, payoffs, each Greek, buying, covered selling, spreads, assignment and expiration, then paper practice, with a short check at each step. |
| [options-trade-risk-review](skills/options-trade-risk-review/SKILL.md) | Reviews a proposed options position before the user decides on it: confirms every leg, computes maximum loss and gain in money with fees, breakevens, share-equivalent exposure, events before expiration, liquidity, assignment exposure and fit against the user's own risk limit, then reports gaps plainly. |
| [payoff-diagram-builder](skills/payoff-diagram-builder/SKILL.md) | Builds an at-expiration profit and loss table and payoff diagram for single options, stock plus options and multi-leg spreads, with a small included script, and reads off maximum gain, maximum loss and breakeven prices in money. |
| [straddle-strangle-learning](skills/straddle-strangle-learning/SKILL.md) | Teaches straddles and strangles, the positions that bet on the size of a move rather than its direction: long versions that need a big move to pay for two premiums, short versions with large or unlimited loss, the two breakevens, the move the market has priced in, and IV crush around earnings. |
| [theta-time-decay](skills/theta-time-decay/SKILL.md) | Explains theta and option time decay: how much value an option loses per day with nothing else changing, why decay is uneven and speeds up for near-the-money options close to expiration, how weekends are treated, and what decay means for buyers and sellers. |
| [vega-implied-volatility](skills/vega-implied-volatility/SKILL.md) | Teaches implied volatility and vega: what IV measures, how to turn it into a rough expected move, how vega sizes the effect of a volatility change on a premium, implied versus historical volatility, skew, and why premiums often drop after earnings (IV crush). |
| [vertical-spread-learning](skills/vertical-spread-learning/SKILL.md) | Teaches the four vertical spreads (bull call, bear put, bull put, bear call): debit versus credit, maximum gain and loss, breakevens, how width and strike choice trade off, and the hidden risks of early assignment and pin risk on the short leg. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| I want to learn options trading but I do not know where to start | [options-study-plan](skills/options-study-plan/SKILL.md) |
| How much do I make or lose on this option at different stock prices? | [payoff-diagram-builder](skills/payoff-diagram-builder/SKILL.md) |
| My call lost money even though the stock went up | [option-premium-breakdown](skills/option-premium-breakdown/SKILL.md) |
| My short put got assigned and now I own shares I did not plan to buy | [assignment-and-exercise](skills/assignment-and-exercise/SKILL.md) |
| My options expire this Friday and I am not sure what to do | [expiration-day-checklist](skills/expiration-day-checklist/SKILL.md) |
| Check the real risk of this credit spread before I place it | [options-trade-risk-review](skills/options-trade-risk-review/SKILL.md) |

## Who it is for

For beginners who want to understand options before they ever trade one, stock investors who are curious about covered calls or protective puts, students on a finance course, and anyone who has been shown an options strategy and wants to know what can really go wrong. The skills give an agent a fixed teaching order, payoff tables and a small payoff script, plain explanations of delta, gamma, theta and vega, and step-by-step reviews of assignment, expiry and selling risk. The agent explains and calculates; it never recommends a trade or places an order.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the options-study-plan skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### What is the difference between a call option and a put option?

A call gives the buyer the right to buy the underlying at the strike price until expiry. A put gives the buyer the right to sell it at the strike. The seller of either option takes the matching obligation in return for the premium.

### How much can you lose buying options?

When you buy a call or a put, the most you can lose is the premium you paid plus fees, and losing all of it is a common outcome when an option expires out of the money. The premium shown is usually per share, so multiply it by the contract multiplier (often 100) to get the money at risk.

### Is selling options riskier than buying them?

A seller receives a fixed premium but takes on an obligation whose loss can be much larger. A short call without the shares has no upper limit on its loss, and a short put can lose almost the full strike value if the underlying falls to zero.

### What are the option Greeks in simple terms?

Delta is how much the option price moves for a small move in the underlying. Gamma is how fast delta changes. Theta is the value lost per day from time passing, and vega is the change in price for a one point move in implied volatility.

### What happens when an option is assigned?

Assignment means the seller must fulfil the contract because a holder exercised. For a physically settled stock option, the seller of a call delivers shares at the strike and the seller of a put buys shares at the strike; for a cash-settled option, money changes hands instead.

### What is IV crush in options?

IV crush is the drop in implied volatility, and so in option premiums, that often follows a scheduled event such as an earnings report once the uncertainty has passed. A buyer can be right about the direction of the move and still lose money if the fall in implied volatility outweighs the gain.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/options-learning-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
