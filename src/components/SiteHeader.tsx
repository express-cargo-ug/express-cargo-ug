import { Link, useLocation } from "wouter";
import { ShoppingCart, Package, PlaneTakeoff, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { cn } from "@/lib/utils";

export default function SiteHeader({ variant = "solid" }: { variant?: "solid" | "overlay" }) {
  const { items } = useCart();
  const { currency, toggleCurrency } = useCurrency();
  const [location] = useLocation();

  const count = items.reduce((s, x) => s + x.quantity, 0);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b",
        variant === "overlay"
          ? "border-transparent bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/35"
          : "bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/">
            <div className="h-10 w-10 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-sm cursor-pointer">
              <PlaneTakeoff className="h-5 w-5" />
            </div>
          </Link>
          <div className="leading-tight">
            <Link href="/">
              <div className="text-lg font-extrabold tracking-tight cursor-pointer">EXPRESS CARGO UG</div>
            </Link>
            <div className="text-xs text-muted-foreground">Dubai → Uganda • Tech Shipping</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-2 text-sm">
          <Link href="/">
            <a
              className={cn(
                "px-3 py-2 rounded-full hover:bg-secondary transition",
                location === "/" && "bg-secondary"
              )}
            >
              Home
            </a>
          </Link>
          <Link href="/shop">
            <a
              className={cn(
                "px-3 py-2 rounded-full hover:bg-secondary transition",
                location === "/shop" && "bg-secondary"
              )}
            >
              Shop
            </a>
          </Link>
          <Link href="/checkout">
            <a
              className={cn(
                "px-3 py-2 rounded-full hover:bg-secondary transition",
                location === "/checkout" && "bg-secondary"
              )}
            >
              Checkout
            </a>
          </Link>
          <Link href="/tracking">
            <a
              className={cn(
                "px-3 py-2 rounded-full hover:bg-secondary transition",
                location === "/tracking" && "bg-secondary"
              )}
            >
              Track Order
            </a>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="rounded-full px-3 h-9 text-xs font-semibold gap-2 border-dashed border-muted-foreground/30 hover:bg-secondary"
            onClick={toggleCurrency}
            title="Switch currency (UGX / AED)"
          >
            <RefreshCcw className="h-3.5 w-3.5 text-muted-foreground" />
            {currency}
          </Button>
          
          <Badge variant="secondary" className="hidden sm:inline-flex gap-2">
            <Package className="h-3.5 w-3.5" />
            Kampala Pickup
          </Badge>
          <Link href="/cart">
            <Button variant="outline" className="relative rounded-full">
              <ShoppingCart className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 rounded-full bg-accent text-accent-foreground text-xs grid place-items-center">
                  {count}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
