// Prices live on the server. The browser only sends a plan id, never an amount.
export const PLANS = {
  tourist: { name: 'Tourist Express', cents: 1900, kind: 'once' },
  full: { name: 'Complete course', cents: 2900, kind: 'once' },
  acad_month: { name: 'Standard Amazigh Academy · monthly', cents: 1200, kind: 'recurring', interval: 'month', days: 31 },
  acad_year: { name: 'Standard Amazigh Academy · yearly', cents: 9900, kind: 'recurring', interval: 'year', days: 366 },
};
export const isPlan = p => typeof p === 'string' && Object.prototype.hasOwnProperty.call(PLANS, p);
export const dollars = cents => (cents / 100).toFixed(2);
