import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { toast } from "sonner";
import { ArrowRight, ShieldCheck, Timer, Truck } from "lucide-react";
import { assets, products } from "@/data/products";
import { formatAED, formatUGX } from "@/lib/catalog";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";

export default function Home() {
  const { addToCart } = useCart();
  const { currency } = useCurrency();
  const featured = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      <SiteHeader variant="overlay" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assets.heroImg}
            alt="Cargo warehouse"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-primary/15" />
          <div className="absolute inset-0 grain" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <Badge className="bg-accent text-accent-foreground">Dubai → Uganda</Badge>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight text-primary-foreground airway-dash">
              Ship Laptops, Phones & Accessories — Fast and Secure
            </h1>
            <p className="mt-5 text-base md:text-lg text-primary-foreground/85">
              EXPRESS CARGO UG helps you buy in Dubai and ship safely to Uganda. Shop popular tech items,
              add to cart, and checkout with your preferred billing option.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop">
                <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
                  Start Shopping <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/checkout">
                <Button variant="outline" className="rounded-full bg-background/15 text-primary-foreground border-primary-foreground/25 hover:bg-background/20">
                  Go to Billing
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-3">
              <Card className="p-4 bg-background/10 border-primary-foreground/15 text-primary-foreground">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4" /> Secure Handling
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Electronics packed and handled with care.
                </div>
              </Card>
              <Card className="p-4 bg-background/10 border-primary-foreground/15 text-primary-foreground">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Timer className="h-4 w-4" /> Fast Dispatch
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Quick processing from Dubai to Kampala.
                </div>
              </Card>
              <Card className="p-4 bg-background/10 border-primary-foreground/15 text-primary-foreground">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Truck className="h-4 w-4" /> Simple Pickup
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Pickup in Kampala (or arrange delivery).
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Featured this week</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Demo catalog (prices shown in {currency}).
            </p>
          </div>
          <Link href="/shop">
            <Button variant="outline" className="rounded-full">View all</Button>
          </Link>
        </div>

        <Separator className="my-6" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {featured.map((p) => (
            <div key={p.id} className="h-[480px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
