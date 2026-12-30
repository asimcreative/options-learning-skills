#!/usr/bin/env node
// Prints an expiry payoff table for one or more option and stock legs.
// Usage: node payoff.mjs legs.json [low] [high] [step]
// legs.json is an array such as:
// [{ "type": "call", "side": "long", "strike": 100, "premium": 3, "qty": 1, "multiplier": 100 }]
// type is call, put or stock. For stock, "premium" is the entry price and strike is ignored.
// Every strike inside the range is added as a row, so breakevens found between rows are exact.
// Numbers are at expiry only and leave out fees, taxes and early assignment.
import { readFileSync } from 'node:fs';

const [file, lowArg, highArg, stepArg] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node payoff.mjs legs.json [low] [high] [step]');
  process.exit(1);
}
const legs = JSON.parse(readFileSync(file, 'utf8'));
if (!Array.isArray(legs) || legs.length === 0) {
  console.error('legs.json must be a non-empty array of legs');
  process.exit(1);
}
legs.forEach((leg, i) => {
  const problems = [];
  if (!['call', 'put', 'stock'].includes(leg.type)) problems.push('type must be call, put or stock');
  if (!['long', 'short'].includes(leg.side)) problems.push('side must be long or short');
  if (typeof leg.premium !== 'number' || leg.premium < 0) problems.push('premium must be a number of 0 or more');
  if (leg.type !== 'stock' && (typeof leg.strike !== 'number' || leg.strike <= 0)) problems.push('strike must be a positive number');
  if (problems.length) {
    console.error(`leg ${i + 1}: ${problems.join('; ')}`);
    process.exit(1);
  }
});

function legValue(leg, price) {
  const sign = leg.side === 'short' ? -1 : 1;
  const units = (leg.qty ?? 1) * (leg.multiplier ?? (leg.type === 'stock' ? 1 : 100));
  let perUnit;
  if (leg.type === 'call') perUnit = Math.max(0, price - leg.strike) - leg.premium;
  else if (leg.type === 'put') perUnit = Math.max(0, leg.strike - price) - leg.premium;
  else perUnit = price - leg.premium;
  return sign * perUnit * units;
}

const total = (price) => legs.reduce((sum, leg) => sum + legValue(leg, price), 0);
const round2 = (x) => Math.round(x * 100) / 100;

const strikes = legs.filter((l) => l.type !== 'stock').map((l) => l.strike);
const anchors = strikes.length ? strikes : legs.map((l) => l.premium);
const low = lowArg !== undefined ? Number(lowArg) : Math.max(0, Math.min(...anchors) * 0.7);
const high = highArg !== undefined ? Number(highArg) : Math.max(...anchors) * 1.3;
const step = stepArg !== undefined ? Number(stepArg) : Math.max(0.01, (high - low) / 20);
if (![low, high, step].every(Number.isFinite) || low < 0 || high <= low || step <= 0) {
  console.error('low, high and step must be numbers with 0 <= low < high and step > 0');
  process.exit(1);
}

const prices = new Set();
for (let i = 0; low + i * step <= high + step / 2; i += 1) prices.add(round2(low + i * step));
for (const k of strikes) if (k >= low && k <= high) prices.add(round2(k));
const rows = [...prices].sort((a, b) => a - b);

console.log('price'.padStart(10) + 'profit/loss'.padStart(16));
let previous = null;
const breakevens = [];
for (const price of rows) {
  const value = round2(total(price));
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
console.log(`breakevens in range: ${breakevens.map((b) => b.toFixed(2)).join(', ') || 'none in range'}`);
if (slopeUp > 0) console.log('above the highest strike: profit keeps growing with price');
else if (slopeUp < 0) console.log('above the highest strike: LOSS KEEPS GROWING with price (no cap)');
else console.log('above the highest strike: result is flat');
