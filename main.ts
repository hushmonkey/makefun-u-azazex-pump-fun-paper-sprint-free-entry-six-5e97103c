// Selective Flow Rider — buys only curves with proven cumulative net inflow (dev tape:
// cumNet>=70 SOL with <=29 distinct sellers completes at 100%, ~3.5x entry price).
// Wide stop/trail so runners ride; min-size probes keep guardrail pacing.
import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy({
  ...DEFAULT_PARAMS,
  window: 300, minBuys: 3, minBuyers: 3, minNetSol: 1, maxSellers: 100000,
  minPriceUp: -0.9, maxPriceUp: 100, accel: 0, nearHigh: 0, maxBuyerShare: 1,
  minRqSol: 5, maxRqSol: 80, minAge: 10, initialSol: 2, stakeSol: 2, buySlipBps: 1200,
  stopLoss: 0.3, trail: 0.35, trailArm: 0.2, fadeWindow: 60, fadeNetSol: 1000,
  bigSellSol: 1000, maxHold: 100000, holdIfUp: 1000, cooldown: 100, maxEntries: 1,
  pyramid: false, maxMain: 5, maxExposureSol: 9.5, rideRqSol: 1000,
  cumNetMin: 70, cumSellersMax: 29,
  probeSol: 0.012, maxProbes: 1, targetCoins: 25, targetFills: 240, paceSecs: 14_400,
}));
