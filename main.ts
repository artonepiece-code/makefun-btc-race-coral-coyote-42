import { runBars, BPS } from './vendor/makefun-bars.ts';
const F=44n, S=134n, MAX=10_000, SCALE=1_000_000_000n;
let fast: bigint | null = null, slow: bigint | null = null;
await runBars({
  onBatch(s) {
    const p = s.close('CBBTC'); if (p === null) return [];
    const pS = p * SCALE;
    if (fast === null) { fast = pS; slow = pS; return []; }
    const prevF = fast, prevS = slow;
    const kF = (2n * SCALE) / (F + 1n), kS = (2n * SCALE) / (S + 1n);
    fast = prevF + (kF * (pS - prevF)) / SCALE;
    slow = prevS + (kS * (pS - prevS)) / SCALE;
    const held = s.positions.get('CBBTC');
    const crossedUp = fast > slow && prevF <= prevS;
    const crossedDown = fast < slow && prevF >= prevS;
    if (crossedUp && held === undefined) {
      const room = s.weightRoom('CBBTC'), amt = room < s.cash ? room : s.cash;
      if (amt >= BigInt(s.hello.fees.min_notional_quote_units)) return [{ side:'buy', symbol:'CBBTC', notional_quote_units: amt, max_slippage_bps: MAX }];
    } else if (crossedDown && held !== undefined) {
      return [{ side:'sell', symbol:'CBBTC', qty: held.qty, max_slippage_bps: MAX }];
    }
    return [];
  },
});
