import { Link } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <Card className="p-8 md:p-10 overflow-hidden relative">
          <div className="absolute -top-14 -right-14 h-48 w-48 rounded-full bg-accent/25 blur-2xl" />
          <div className="absolute -bottom-14 -left-14 h-48 w-48 rounded-full bg-primary/15 blur-2xl" />

          <div className="relative">
            <Badge className="bg-accent text-accent-foreground">Order Submitted</Badge>
            <div className="mt-4 flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-accent" />
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Thank you!</h1>
            </div>

            <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl">
              Your order has been recorded (demo). In a real deployment, this page would show your order ID and
              payment instructions.
            </p>

            <Separator className="my-6" />

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Next steps</div>
                <ul className="mt-2 space-y-1 text-muted-foreground list-disc pl-5">
                  <li>We confirm item availability in Dubai.</li>
                  <li>We share payment details based on your chosen method.</li>
                  <li>We dispatch and notify you for Kampala pickup/delivery.</li>
                </ul>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="font-semibold">Note</div>
                <p className="mt-2 text-muted-foreground">
                  Update the contact details in the footer to your official phone/WhatsApp.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop">
                <Button className="rounded-full bg-primary text-primary-foreground">
                  Continue shopping <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="rounded-full">Back to home</Button>
              </Link>
            </div>
          </div>
        </Card>
      </main>

      <SiteFooter />
    </div>
  );
}
