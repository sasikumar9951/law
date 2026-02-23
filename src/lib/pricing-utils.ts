// Shared pricing and currency utilities for service pages
export const formatCurrency = (amount: number) => {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
};

export const computePricingSummary = (
  price: {
    price: number;
    discountAmount: number | null;
    isCompulsory: boolean;
  }[]
) => {
  const compulsory = price.filter((p) => p.isCompulsory);
  if (compulsory.length === 0) {
    return null;
  }
  const mrp = compulsory.reduce((sum, p) => sum + p.price, 0);
  const discounted = compulsory.reduce(
    (sum, p) => sum + (p.price - (p.discountAmount || 0)),
    0
  );
  const discountPercent =
    mrp > 0 ? Math.round(((mrp - discounted) / mrp) * 100) : 0;
  return { mrp, discounted, discountPercent };
};