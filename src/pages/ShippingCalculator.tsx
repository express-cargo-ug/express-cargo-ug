import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Calculator, Scale, Smartphone, Laptop, Package } from "lucide-react";
import { formatUGX, formatAED } from "@/lib/catalog";
import { useCurrency } from "@/contexts/CurrencyContext";

type CalculatorMode = "weight" | "item";

// Demo rates
const RATES = {
  general_weight: 8, // USD per Kg
  electronics_weight: 12, // USD per Kg (accessories)
  phone_unit: 15, // USD per unit
  laptop_unit: 30, // USD per unit
};

const USD_TO_UGX = 3700;
const USD_TO_AED = 3.67;

export default function ShippingCalculator() {
  const { currency } = useCurrency();
  const [mode, setMode] = useState<CalculatorMode>("weight");
  
  // Weight mode state
  const [weight, setWeight] = useState("");
  const [category, setCategory] = useState("general");

  // Item mode state
  const [itemType, setItemType] = useState("phone");
  const [quantity, setQuantity] = useState("1");

  const [result, setResult] = useState<number | null>(null);

  function calculate() {
    let costUSD = 0;

    if (mode === "weight") {
      const w = parseFloat(weight);
      if (isNaN(w) || w <= 0) return;
      
      const rate = category === "electronics" ? RATES.electronics_weight : RATES.general_weight;
      costUSD = w * rate;
    } else {
      const q = parseInt(quantity);
      if (isNaN(q) || q <= 0) return;

      const rate = itemType === "laptop" ? RATES.laptop_unit : RATES.phone_unit;
      costUSD = q * rate;
    }

    setResult(costUSD);
  }

  function getDisplayPrice(usd: number) {
    if (currency === "UGX") return formatUGX(usd * USD_TO_UGX);
    return formatAED(usd * USD_TO_AED);
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary mb-4">
            <Calculator className="h-8 w-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Shipping Estimator</h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Calculate estimated shipping costs for your cargo from Dubai to Uganda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Button 
                variant={mode === "weight" ? "default" : "outline"}
                onClick={() => { setMode("weight"); setResult(null); }}
                className="flex-1 rounded-full"
              >
                <Scale className="mr-2 h-4 w-4" /> By Weight
              </Button>
              <Button 
                variant={mode === "item" ? "default" : "outline"}
                onClick={() => { setMode("item"); setResult(null); }}
                className="flex-1 rounded-full"
              >
                <Smartphone className="mr-2 h-4 w-4" /> By Item
              </Button>
            </div>

            <div className="space-y-4">
              {mode === "weight" ? (
                <>
                  <div className="space-y-2">
                    <Label>Cargo Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="rounded-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Goods ($8/kg)</SelectItem>
                        <SelectItem value="electronics">Electronics/Accessories ($12/kg)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Weight (Kg)</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        min="0.1" 
                        step="0.1"
                        placeholder="e.g. 5.5" 
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="rounded-full pr-12"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">kg</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label>Item Type</Label>
                    <Select value={itemType} onValueChange={setItemType}>
                      <SelectTrigger className="rounded-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="phone">Mobile Phone ($15/unit)</SelectItem>
                        <SelectItem value="laptop">Laptop ($30/unit)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input 
                      type="number" 
                      min="1" 
                      placeholder="e.g. 1" 
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="rounded-full"
                    />
                  </div>
                </>
              )}

              <Button 
                onClick={calculate}
                className="w-full rounded-full mt-2" 
                size="lg"
              >
                Calculate Estimate
              </Button>
            </div>
          </Card>

          <Card className="p-8 h-full flex flex-col justify-center items-center text-center bg-secondary/30 border-dashed">
            {result !== null ? (
              <div className="animate-in zoom-in-50 duration-300">
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Estimated Cost</div>
                <div className="text-5xl font-extrabold text-primary tracking-tight">
                  {getDisplayPrice(result)}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  approx. ${result.toFixed(2)} USD
                </div>
                <Separator className="my-6" />
                <div className="text-xs text-muted-foreground max-w-xs mx-auto">
                  * This is an estimate only. Final weight/dimensions may affect actual pricing. Customs fees not included.
                </div>
              </div>
            ) : (
              <div className="text-muted-foreground/50">
                <Package className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p>Enter details to see pricing</p>
              </div>
            )}
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
