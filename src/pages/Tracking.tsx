import { useState } from "react";
import { Link } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, Package, Truck, Plane, MapPin, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type TrackingStep = {
  title: string;
  date: string;
  location?: string;
  status: "completed" | "current" | "pending";
  icon: React.ElementType;
};

type OrderStatus = {
  id: string;
  status: "Processing" | "In Transit" | "Delivered" | "NotFound";
  steps: TrackingStep[];
  estimatedDelivery?: string;
};

// Demo data simulator
function getTrackingInfo(orderId: string): OrderStatus {
  // Demo: Specific IDs return specific states
  if (orderId === "ORD-123") {
    return {
      id: orderId,
      status: "Delivered",
      estimatedDelivery: "Delivered on Feb 26, 2026",
      steps: [
        { title: "Order Placed", date: "Feb 20, 10:00 AM", location: "Online", status: "completed", icon: Package },
        { title: "Package Received at Warehouse", date: "Feb 20, 04:15 PM", location: "Deira, Dubai", status: "completed", icon: CheckCircle2 },
        { title: "Processed & Consolidated", date: "Feb 21, 09:30 AM", location: "Al Quoz Logistics Center", status: "completed", icon: CheckCircle2 },
        { title: "Departed Origin Facility", date: "Feb 21, 08:00 PM", location: "DXB Airport Cargo Terminal", status: "completed", icon: Plane },
        { title: "In Transit - Flight EK729", date: "Feb 22, 02:00 AM", location: "Airspace", status: "completed", icon: Plane },
        { title: "Arrived at Destination", date: "Feb 25, 06:45 AM", location: "Entebbe International Airport", status: "completed", icon: MapPin },
        { title: "Customs Clearance Completed", date: "Feb 25, 02:20 PM", location: "Entebbe Customs", status: "completed", icon: CheckCircle2 },
        { title: "Arrived at Pickup Center", date: "Feb 26, 09:00 AM", location: "Kampala Office, Plaza Building", status: "completed", icon: Truck },
      ],
    };
  }

  if (orderId === "ORD-456") {
    return {
      id: orderId,
      status: "In Transit",
      estimatedDelivery: "Est. Mar 02, 2026",
      steps: [
        { title: "Order Placed", date: "Feb 27, 09:15 AM", location: "Online", status: "completed", icon: Package },
        { title: "Received at Warehouse", date: "Feb 27, 04:00 PM", location: "Deira, Dubai", status: "completed", icon: CheckCircle2 },
        { title: "Export Scanned", date: "Feb 27, 11:30 PM", location: "DXB Airport", status: "completed", icon: Plane },
        { title: "In Transit", date: "Feb 28, 01:20 AM", location: "Flight to EBB", status: "current", icon: Plane },
        { title: "Customs Clearance", date: "Pending", location: "Entebbe", status: "pending", icon: MapPin },
        { title: "Ready for Pickup", date: "Pending", location: "Kampala", status: "pending", icon: Truck },
      ],
    };
  }

  // Default "Not Found" for short/empty, or "Processing" for others to make it fun
  if (orderId.length < 5) {
    return { id: orderId, status: "NotFound", steps: [] };
  }

  return {
    id: orderId,
    status: "Processing",
    estimatedDelivery: "Calculating...",
    steps: [
      { title: "Order Placed", date: "Just now", status: "completed", icon: Package },
      { title: "Processing", date: "In Progress", status: "current", icon: Clock },
      { title: "Shipped via Air Cargo", date: "Pending", status: "pending", icon: Plane },
      { title: "Arrived in Uganda", date: "Pending", status: "pending", icon: MapPin },
      { title: "Ready for Pickup", date: "Pending", status: "pending", icon: Truck },
    ],
  };
}

export default function Tracking() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<OrderStatus | null>(null);
  const [loading, setLoading] = useState(false);

  function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setResult(getTrackingInfo(orderId.trim()));
      setLoading(false);
    }, 800);
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Track Your Order</h1>
          <p className="mt-3 text-muted-foreground">
            Enter your Order ID to check the current shipping status.
          </p>
        </div>

        <Card className="p-6 md:p-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter Order ID (e.g., ORD-456)"
                className="pl-10 h-12 rounded-full text-base"
              />
            </div>
            <Button
              type="submit"
              disabled={loading || !orderId}
              className="h-12 px-8 rounded-full bg-primary text-primary-foreground font-semibold"
            >
              {loading ? "Searching..." : "Track Order"}
            </Button>
          </form>

          {result && (
            <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Separator className="mb-8" />

              {result.status === "NotFound" ? (
                <div className="text-center py-8">
                  <div className="mx-auto h-12 w-12 rounded-full bg-destructive/10 grid place-items-center text-destructive mb-3">
                    <Search className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">Order Not Found</h3>
                  <p className="text-muted-foreground mt-1">
                    We couldn't find an order with ID <span className="font-mono text-foreground">"{result.id}"</span>.
                    Please check and try again.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Order ID: <span className="font-mono font-medium text-foreground">{result.id}</span></div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold">{result.status}</h2>
                        <Badge
                          variant={result.status === "Delivered" ? "default" : "secondary"}
                          className={cn(
                            result.status === "Processing" && "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
                            result.status === "In Transit" && "bg-blue-100 text-blue-800 hover:bg-blue-100",
                            result.status === "Delivered" && "bg-green-100 text-green-800 hover:bg-green-100"
                          )}
                        >
                          {result.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Estimated Delivery</div>
                      <div className="font-semibold">{result.estimatedDelivery}</div>
                    </div>
                  </div>

                  <div className="relative space-y-8 pl-8 before:absolute before:left-3.5 before:top-2 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-border">
                    {result.steps.map((step, idx) => {
                      const Icon = step.icon;
                      const isCompleted = step.status === "completed";
                      const isCurrent = step.status === "current";

                      return (
                        <div key={idx} className="relative">
                          <div
                            className={cn(
                              "absolute -left-[2.15rem] top-0 h-8 w-8 rounded-full border-2 flex items-center justify-center bg-background z-10",
                              isCompleted ? "border-primary bg-primary text-primary-foreground" :
                              isCurrent ? "border-primary text-primary ring-4 ring-primary/20" :
                              "border-muted-foreground/30 text-muted-foreground"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className={cn("font-semibold", !isCompleted && !isCurrent && "text-muted-foreground")}>
                              {step.title}
                            </div>
                            <div className="text-sm text-muted-foreground">{step.date}</div>
                            {step.location && (
                              <div className="text-xs text-muted-foreground/80 flex items-center gap-1 mt-0.5">
                                <MapPin className="h-3 w-3" /> {step.location}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 pt-8 border-t text-center">
            <p className="text-sm text-muted-foreground">
              Try demo IDs: <span className="font-mono text-foreground cursor-pointer hover:underline" onClick={() => setOrderId("ORD-456")}>ORD-456</span> (In Transit) or <span className="font-mono text-foreground cursor-pointer hover:underline" onClick={() => setOrderId("ORD-123")}>ORD-123</span> (Delivered)
            </p>
          </div>
        </Card>
      </main>

      <SiteFooter />
    </div>
  );
}
