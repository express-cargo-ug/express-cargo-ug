import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { formatUGX, formatAED } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { currency } = useCurrency();
  
  // 3D Tilt Logic
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Glare effect
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial="initial"
      whileHover="hover"
      style={{
        perspective: 1000,
      }}
      className="relative group h-full"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full rounded-2xl bg-card border text-card-foreground shadow-sm transition-all duration-200 ease-out"
      >
        {/* Card Content with Depth */}
        <div style={{ transform: "translateZ(20px)" }} className="relative z-10 h-full flex flex-col">
          
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-secondary/50">
            <motion.img
              src={product.image}
              alt={product.name}
              style={{ transform: "translateZ(40px)" }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {/* Overlay Glare */}
            <motion.div 
               style={{ 
                 background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.3) 0%, transparent 80%)`,
                 transform: "translateZ(41px)" 
               }}
               className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
          </div>

          {/* Details */}
          <div className="p-5 flex flex-col flex-1">
            <div className="flex items-center justify-between gap-3 mb-2">
              <Badge variant="secondary" className="opacity-90">{product.category}</Badge>
              {!product.inStock && <Badge variant="destructive">Out of stock</Badge>}
            </div>
            
            <h3 className="font-semibold leading-snug line-clamp-2 mb-2" style={{ transform: "translateZ(30px)" }}>
              {product.name}
            </h3>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {product.description}
            </p>

            <div className="mt-auto pt-2 space-y-4">
              <div className="flex items-baseline justify-between gap-3" style={{ transform: "translateZ(25px)" }}>
                <div className="text-xl font-extrabold text-primary">
                  {currency === "UGX" ? formatUGX(product.priceUGX) : formatAED(product.priceAED)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {currency === "UGX" ? formatAED(product.priceAED) : formatUGX(product.priceUGX)}
                </div>
              </div>

              <motion.div style={{ transform: "translateZ(50px)" }}>
                <Button
                  disabled={!product.inStock}
                  className="w-full rounded-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent affecting parent links if any
                    addToCart(product, 1);
                    toast.success("Added to cart", { description: product.name });
                  }}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" /> Add to cart
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Card Shadow/Border Depth */}
        <div 
          className="absolute inset-0 rounded-2xl bg-foreground/5 -z-10 transform translate-y-4 translate-z-[-20px] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
        />
      </motion.div>
    </motion.div>
  );
}
