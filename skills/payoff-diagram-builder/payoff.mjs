#!/usr/bin/env node
// Prints an expiry payoff table for one or more option and stock legs.
// Usage: node payoff.mjs legs.json [low] [high] [step]
// legs.json is an array such as:
// [{ "type": "call", "side": "long", "strike": 100, "premium": 3, "qty": 1, "multiplier": 100 }]
// type is call, put or stock. For stock, "premium" is the entry price and strike is ignored.
// Numbers are at expiry only and leave out fees, taxes and early assignment.
import { readFileSync } from 'node:fs';

const [file, lowArg, highArg, stepArg] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node payoff.mjs legs.json [low] [high] [step]');
  process.exit(1);
}
const legs = JSON.parse(readFileSync(file, 'utf8'));

function legValue(leg, price) {
  const sign = leg.side === 'short' ? -1 : 1;
  const units = (leg.qty ?? 1) * (leg.multiplier ?? (leg.type === 'stock' ? 1 : 100));
  let perUnit;
  if (leg.type === 'call') perUnit = Math.max(0, price - leg.strike) - leg.premium;
  else if (leg.type === 'put') perUnit = Math.max(0, leg.strike - price) - leg.premium;
  else if (leg.type === 'stock') perUnit = price - leg.premium;
  else throw new Error(`unknown leg type ${leg.type}`);
  return sign * perUnit * units;
}

const total = (price) => legs.reduce((sum, leg) => sum + legValue(leg, price), 0);

const strikes = legs.filter((l) => l.type !== 'stock').map((l) => l.strike);
const anchors = strikes.length ? strikes : legs.map((l) => l.premium);
const low = lowArg !== undefined ? Number(lowArg) : Math.max(0, Math.min(...anchors) * 0.7);
const high = highArg !== undefined ? Number(highArg) : Math.max(...anchors) * 1.3;
const step = stepArg !== undefined ? Number(stepArg) : Math.max(0.01, (high - low) / 20);

console.log('price'.padStart(10) + 'profit/loss'.padStart(16));
let previous = null;
const breakevens = [];
for (let p = low; p <= high + step / 2; p += step) {
  const price = Math.round(p * 100) / 100;
  const value = total(price);
  console.log(price.toFixed(2).padStart(10) + value.toFixed(2).padStart(16));
  if (previous && previous.value !== 0 && value !== 0 && Math.sign(previous.value) !== Math.sign(value)) {
    const t = previous.value / (previous.value - value);
    breakevens.push(previous.price + t * (price - previous.price));
  }
  if (value === 0) breakevens.push(price);
  previous = { price, value };
}

// Slope beyond the highest strike shows whether gains or losses keep growing.
const top = Math.max(...anchors) * 10;
const slopeUp = total(top + 1) - total(top);
console.log('');
console.log(`at a price of 0: ${total(0).toFixed(2)}`);
console.log(`breakevens (approximate): ${breakevens.map((b) => b.toFixed(2)).join(', ') || 'none in range'}`);
if (slopeUp > 0) console.log('above the highest strike: profit keeps growing with price');
else if (slopeUp < 0) console.log('above the highest strike: LOSS KEEPS GROWING with price (no cap)');
else console.log('above the highest strike: result is flat');
