/**
 * Calculator assumptions. These are planning estimates, not quotes.
 * Adjust to the installer's real prices and the local tariff.
 */
export type Segment = 'residential' | 'society' | 'commercial';

export const calculatorConfig = {
  /** Units generated per kW per month, averaged over a year including monsoon */
  unitsPerKwPerMonth: 110,
  /** Share of the bill that solar can offset (fixed charges remain) */
  maxBillOffset: 0.9,
  bill: { min: 1500, max: 25000, step: 500, initial: 4000 },
  segments: {
    residential: { label: 'Residential', tariff: 9.5, costPerKw: 70000, costPerKwAbove3: 60000 },
    society: { label: 'Housing Society', tariff: 10, costPerKw: 55000, costPerKwAbove3: 55000 },
    commercial: { label: 'Commercial', tariff: 11, costPerKw: 48000, costPerKwAbove3: 48000 },
  },
};
