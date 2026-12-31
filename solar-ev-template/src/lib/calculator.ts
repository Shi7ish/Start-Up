import { calculatorConfig as cfg, type Segment } from '../config/calculatorConfig';

/** PM Surya Ghar central assistance (general category states) */
export function subsidyFor(kw: number, segment: Segment): number {
  if (segment === 'commercial') return 0;
  // Group housing societies: common-area load, capped at 500 kW
  if (segment === 'society') return Math.round(18000 * Math.min(kw, 500));
  return Math.round(30000 * Math.min(kw, 2) + 18000 * Math.min(Math.max(kw - 2, 0), 1));
}

export function estimate(bill: number, segment: Segment) {
  const s = cfg.segments[segment];
  const monthlyUnits = bill / s.tariff;
  const rawKw = (monthlyUnits * cfg.maxBillOffset) / cfg.unitsPerKwPerMonth;
  const step = segment === 'residential' ? 0.5 : 1;
  const kw = Math.max(1, Math.round(rawKw / step) * step);
  const cost = kw * (kw > 3 ? s.costPerKwAbove3 : s.costPerKw);
  const subsidy = subsidyFor(kw, segment);
  const yearlySavings = Math.round(
    Math.min(kw * cfg.unitsPerKwPerMonth * s.tariff, bill * cfg.maxBillOffset) * 12,
  );
  const netCost = cost - subsidy;
  return { kw, cost, subsidy, netCost, yearlySavings, paybackYears: netCost / yearlySavings };
}
