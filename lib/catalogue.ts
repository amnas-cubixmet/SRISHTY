// Only populate these records after the owner has confirmed the exact products and prices.
export type VerifiedProduct = { id: string; name: string; price: number; offerPrice?: number; verified: true };
export type VerifiedPackage = VerifiedProduct & { includes: string[] };
export const verifiedProducts: VerifiedProduct[] = [];
export const verifiedPackages: VerifiedPackage[] = [];
const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const validPrice = (n: number | undefined): n is number => typeof n === "number" && Number.isFinite(n) && n > 0;
const currentPrice = (p: VerifiedProduct) => validPrice(p.offerPrice) && p.offerPrice < p.price ? p.offerPrice : p.price;
export const verifiedOffers = verifiedProducts.filter(p => p.verified && validPrice(p.price) && validPrice(p.offerPrice) && p.offerPrice < p.price);
export function CataloguePrice(id: string): string {
  const product = [...verifiedProducts, ...verifiedPackages].find(p => p.id === id && p.verified && validPrice(p.price));
  return product ? money(currentPrice(product)) : "Contact Us for Best Price";
}
export const budgetGroups = [5000, 10000, 20000, 30000].map(limit => ({
  limit, label: "Under " + money(limit),
  products: verifiedProducts.filter(p => p.verified && validPrice(p.price) && currentPrice(p) < limit),
})).filter(group => group.products.length > 0);
