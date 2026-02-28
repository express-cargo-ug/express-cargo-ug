import { Link } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-16">
        <Card className="p-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">404</h1>
          <p className="mt-2 text-sm text-muted-foreground">That page does not exist.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/">
              <Button className="rounded-full">Go home</Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="rounded-full">Shop</Button>
            </Link>
          </div>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
