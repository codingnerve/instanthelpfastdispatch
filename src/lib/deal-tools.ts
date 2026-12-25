export const categories = ["British", "Indian", "Italian", "Afternoon tea"] as const;
export type Category = (typeof categories)[number];

export const sorts = [
  { value: "price-low", label: "Price, low to high" },
  { value: "price-high", label: "Price, high to low" },
  { value: "saving", label: "Biggest % off" },
] as const;
export type Sort = (typeof sorts)[number]["value"];

/** Prices in pounds. */
type Prices = { was: number; now: number };

/** Whole percent saved, rounded down so a deal is never overstated. */
export function percentOff({ was, now }: Prices): number {
  return Math.floor(((was - now) / was) * 100);
}

export function formatPounds(amount: number): string {
  return `£${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

export function selectDeals<T extends Prices & { category: Category }>(
  deals: T[],
  category: Category | "All",
  sort: Sort,
): T[] {
  return deals
    .filter((d) => category === "All" || d.category === category)
    .sort((a, b) => {
      if (sort === "price-low") return a.now - b.now;
      if (sort === "price-high") return b.now - a.now;
      return percentOff(b) - percentOff(a);
    });
}
