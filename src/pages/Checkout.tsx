import { useMemo } from "react";
import { useLocation, Link } from "wouter";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { formatUGX, formatAED } from "@/lib/catalog";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight, BadgeCheck } from "lucide-react";

const PaymentMethods = [
  "Mobile Money (MTN/Airtel)",
  "Credit/Debit Card",
  "Bank Transfer",
] as const;

type PaymentMethod = (typeof PaymentMethods)[number];

const schema = z.object({
  fullName: z.string().min(2, "Enter your name"),
  phone: z.string().min(7, "Enter a valid phone"),
  email: z.string().email("Enter a valid email"),
  deliveryCity: z.string().min(2, "Enter city"),
  deliveryAddress: z.string().min(5, "Enter delivery/pickup details"),
  paymentMethod: z.enum(PaymentMethods),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, subtotalUGX, clearCart } = useCart();
  const { currency } = useCurrency();

  // Helper to get total in AED
  const subtotalAED = useMemo(() => items.reduce((sum, it) => sum + it.product.priceAED * it.quantity, 0), [items]);

  const shippingEstimateUGX = useMemo(() => {
    // simple demo estimate: 2.5% of subtotal with min 25,000
    if (items.length === 0) return 0;
    return Math.max(25000, Math.round(subtotalUGX * 0.025));
  }, [items.length, subtotalUGX]);
  
  const shippingEstimateAED = useMemo(() => {
    if (items.length === 0) return 0;
    return Math.max(25, Math.round(subtotalAED * 0.025));
  }, [items.length, subtotalAED]);

  const totalUGX = subtotalUGX + shippingEstimateUGX;
  const totalAED = subtotalAED + shippingEstimateAED;

  const displaySubtotal = currency === "UGX" ? formatUGX(subtotalUGX) : formatAED(subtotalAED);
  const displayShipping = currency === "UGX" ? formatUGX(shippingEstimateUGX) : formatAED(shippingEstimateAED);
  const displayTotal = currency === "UGX" ? formatUGX(totalUGX) : formatAED(totalAED);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      paymentMethod: "Mobile Money (MTN/Airtel)",
      deliveryCity: "Kampala",
    },
  });

  const selectedPaymentMethod = form.watch("paymentMethod");

  function onSubmit(values: FormValues) {
    if (items.length === 0) {
      toast.error("Your cart is empty", { description: "Add items before checkout." });
      return;
    }

    // Demo-only "place order" flow
    toast.success("Order placed (demo)", {
      description: `Payment method: ${values.paymentMethod}`,
    });

    clearCart();
    setLocation("/success");
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Billing & Checkout</h1>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
              Fill in your details, select a payment method, and submit your order.
              This website is a static demo (no real payment processing).
            </p>
          </div>
          <Link href="/cart">
            <Button variant="outline" className="rounded-full">Back to cart</Button>
          </Link>
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <Card className="p-5 lg:col-span-2">
            <div className="text-lg font-extrabold">Customer Details</div>
            <Separator className="my-4" />

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full name</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-full" placeholder="Your name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone number</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-full" placeholder="e.g. +256 7xx xxx xxx" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-full" placeholder="you@email.com" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="deliveryCity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-full" placeholder="Kampala" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="deliveryAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery / pickup details</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          className="min-h-24 rounded-2xl"
                          placeholder="Kampala pickup / building / street / landmark..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Payment method</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-full">
                              <SelectValue placeholder="Select payment method" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PaymentMethods.map((m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {selectedPaymentMethod === "Mobile Money (MTN/Airtel)" && (
                    <div className="col-span-full rounded-2xl bg-secondary/50 border border-secondary p-4 animate-in fade-in slide-in-from-top-2">
                      <div className="text-sm font-semibold text-primary">Mobile Money Instructions</div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        Please send the total amount to:
                      </div>
                      <div className="mt-2 text-xl font-extrabold text-foreground tracking-tight">
                        +256 708 425 064
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Supports both MTN and Airtel. Use your Order ID as reference.
                      </div>
                    </div>
                  )}

                  <FormField
                    control={form.control}
                    name="note"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Note (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-full" placeholder="Any special instructions..." />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                  disabled={items.length === 0}
                >
                  Place order <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {items.length === 0 && (
                  <div className="text-xs text-muted-foreground">
                    Your cart is empty — add products first.
                  </div>
                )}
              </form>
            </Form>
          </Card>

          <Card className="p-5 h-fit sticky top-24">
            <div className="text-lg font-extrabold">Order Summary</div>
            <Separator className="my-4" />

            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.product.id} className="flex items-start justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{it.product.name}</div>
                    <div className="text-xs text-muted-foreground">Qty {it.quantity}</div>
                  </div>
                  <div className="font-semibold">
                    {currency === "UGX" 
                      ? formatUGX(it.product.priceUGX * it.quantity)
                      : formatAED(it.product.priceAED * it.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{displaySubtotal}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping (est.)</span>
              <span className="font-semibold">{displayShipping}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-base">
              <span className="font-extrabold">Total</span>
              <span className="font-extrabold">{displayTotal}</span>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-2xl border p-3 text-xs text-muted-foreground">
              <BadgeCheck className="h-4 w-4 text-accent shrink-0" />
              <div>
                Billing options enabled: <span className="font-semibold">Mobile Money, Card, Bank Transfer</span>.
              </div>
            </div>
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
