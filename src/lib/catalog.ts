export type ProductCategory = "Laptops" | "Phones" | "Accessories" | "Gaming" | "Tablets" | "Cameras";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  priceUGX: number;
  priceAED: number;
  image: string; // imported asset URL
  description: string;
  inStock: boolean;
};

export const aedToUgxRate = 1050; // demo-only estimate for display

export function formatUGX(v: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0,
  }).format(v);
}

export function formatAED(v: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(v);
}
