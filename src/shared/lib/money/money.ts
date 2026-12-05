const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** Prices are kept in integer cents so totals never pick up float noise (0.1 + 0.2). */
export const toCents = (dollars: number): number => Math.round(dollars * 100);

export const formatPrice = (cents: number): string => usd.format(cents / 100);
