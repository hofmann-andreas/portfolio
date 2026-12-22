export const START_AMOUNT = 10_000;
export const YEARS = 30;

export interface GrowthYear {
  year: number;
  /** Everything put in so far, starting amount included. */
  paidIn: number;
  interest: number;
}

/** Same maths as the live app's defaults: yearly compounding, deposits at each month's end. */
export function projectGrowth(monthly: number, ratePercent: number): GrowthYear[] {
  const monthlyRate = (1 + ratePercent / 100) ** (1 / 12) - 1;
  let balance = START_AMOUNT;

  return Array.from({ length: YEARS }, (_, index) => {
    for (let month = 0; month < 12; month++) {
      balance += balance * monthlyRate + monthly;
    }
    const year = index + 1;
    const paidIn = START_AMOUNT + monthly * 12 * year;
    // Rounding noise can dip below zero at a 0% return.
    return { year, paidIn, interest: Math.max(0, balance - paidIn) };
  });
}

/** Grouped by hand: Intl's de-CH separator differs between Node and browsers and breaks hydration. */
export function formatChf(value: number) {
  return `CHF ${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, "'")}`;
}
