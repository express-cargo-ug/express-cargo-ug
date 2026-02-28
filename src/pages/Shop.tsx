import { useMemo, useState } from "react";
import { toast } from "sonner";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { products } from "@/data/products";
import type { ProductCategory } from "@/lib/catalog";
import { formatAED, formatUGX } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const tabs: (ProductCategory | "All")[] = ["All", "Laptops", "Phones", "Tablets", "Cameras", "Gaming", "Accessories"];

export default function Shop() {
  const { addToCart } = useCart();
  const { currency } = useCurrency();
  const [active, setActive] = useState<(typeof tabs)[number]>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return products.filter((p) => {
      const inTab = active === "All" ? true : p.category === active;
      const inQuery = !query
        ? true
        : (p.name + " " + p.description).toLowerCase().includes(query);
      return inTab && inQuery;
    });
  }, [active, q]);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Shop</h1>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl">
              Browse laptops, phones and accessories shipped from Dubai to Uganda. Prices are shown in {currency}.
            </p>
          </div>

          <div className="w-full md:w-[360px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products..."
                className="pl-10 rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Tabs value={active} onValueChange={(v) => setActive(v as any)}>
            <TabsList className="rounded-full">
              {tabs.map((t) => (
                <TabsTrigger key={t} value={t} className="rounded-full">
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={active} className="mt-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                {filtered.map((p) => (
                  <div key={p.id} className="h-[480px]">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="mt-14 text-center text-sm text-muted-foreground">
                  No items match your search.
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
