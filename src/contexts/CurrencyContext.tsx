import { createContext, useContext, useState, useEffect } from "react";

export type Currency = "UGX" | "AED";

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggleCurrency: () => void;
};

const CurrencyContext = createContext<CurrencyContextType | null>(null);

const LS_KEY = "expressCargoUG.currency";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      return (localStorage.getItem(LS_KEY) as Currency) || "UGX";
    } catch {
      return "UGX";
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, currency);
  }, [currency]);

  function toggleCurrency() {
    setCurrency((prev) => (prev === "UGX" ? "AED" : "UGX"));
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, toggleCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
