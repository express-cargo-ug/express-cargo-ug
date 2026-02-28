import { Link } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { formatAED, formatUGX } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { items, removeFromCart, setQty, subtotalUGX } = useCart();
  const { currency } = useCurrency();

  // Helper to get total in current currency
  // Note: subtotalUGX is always in UGX, we need to convert back if AED is selected
  // Ideally context should provide both or we use a fixed rate
  // For simplicity using the fixed rate from catalog
  const subtotalAED = items.reduce((sum, it) => sum + it.product.priceAED * it.quantity, 0);
  
  const displaySubtotal = currency === "UGX" ? formatUGX(subtotalUGX) : formatAED(subtotalAED);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Your Cart</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Review items before checkout. Prices in {currency}.
            </p>
          </div>
          <Link href="/shop">
            <Button variant="outline" className="rounded-full">Continue shopping</Button>
          </Link>
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.length === 0 ? (
              <Card className="p-8 text-center">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-secondary grid place-items-center">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">Your cart is empty</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Go to shop and add products.
                </div>
                <div className="mt-5">
                  <Link href="/shop">
                    <Button className="rounded-full">Browse products</Button>
                  </Link>
                </div>
              </Card>
            ) : (
              items.map((it) => (
                <Card key={it.product.id} className="p-4 flex gap-4">
                  <div className="h-22 w-22 rounded-xl overflow-hidden bg-secondary shrink-0">
                    <img
                      src={it.product.image}
                      alt={it.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold leading-snug">{it.product.name}</div>
                    <div className="text-sm text-muted-foreground">{it.product.category}</div>

                    <div className="mt-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Qty</span>
                        <Input
                          type="number"
                          min={1}
                          value={it.quantity}
                          onChange={(e) => setQty(it.product.id, Math.max(1, Number(e.target.value || 1)))}
                          className="w-20 rounded-full"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="font-extrabold text-primary">
                          {currency === "UGX" 
                            ? formatUGX(it.product.priceUGX * it.quantity) 
                            : formatAED(it.product.priceAED * it.quantity)}
                        </div>
                        <Button
                          variant="outline"
                          className="rounded-full"
                          onClick={() => removeFromCart(it.product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          <div>
            <Card className="p-5 sticky top-24">
              <div className="text-lg font-extrabold">Order Summary</div>
              <Separator className="my-4" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{displaySubtotal}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-xs text-muted-foreground">Calculated at checkout</span>
              </div>

              <Separator className="my-4" />

              <Link href="/checkout">
                <Button
                  disabled={items.length === 0}
                  className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Proceed to checkout <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <div className="mt-3 text-xs text-muted-foreground">
                Note: This is a demo checkout (no real payment processing).
              </div>
            </Card>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
