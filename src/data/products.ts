import type { Product, ProductCategory } from "@/lib/catalog";

import heroImg from "@/assets/hero/hero.png";

// Laptops
import macbook14 from "@/assets/products/image_w1024_h1024_product-macbook-pro-14-generic.png";
import ultrabook13 from "@/assets/products/image_w1024_h1024_product-windows-ultrabook-13-gen.png";
import gaming16 from "@/assets/products/image_w1024_h1024_product-gaming-laptop-16-generic.png";

// Phones
import iphonePro from "@/assets/products/image_w1024_h1024_product-iphone-pro-generic.png";
import androidFlagship from "@/assets/products/image_w1024_h1024_product-android-flagship-generic.png";

// Tablets
import tabletPro from "@/assets/products/image_w1024_h1024_product-tablet-pro-keyboard.png";

// Cameras & Drones
import cameraMirrorless from "@/assets/products/image_w1024_h1024_product-camera-mirrorless.png";
import droneCamera from "@/assets/products/image_w1024_h1024_product-drone-camera.png";

// Gaming
import consoleNextGen from "@/assets/products/image_w1024_h1024_product-console-nextgen.png";
import vrHeadset from "@/assets/products/image_w1024_h1024_product-vr-headset.png";

// Accessories / Wearables
import smartwatchUltra from "@/assets/products/image_w1024_h1024_product-smartwatch-ultra.png";
import headphonesNoiseCancel from "@/assets/products/image_w1024_h1024_product-headphones-noise-cancell.png";
import speakerPortable from "@/assets/products/image_w1024_h1024_product-speaker-portable-blue.png";
import earbuds from "@/assets/products/image_w1024_h1024_product-airpods-generic.png";
import headphones from "@/assets/products/image_w1024_h1024_product-headphones-generic.png";
import charger from "@/assets/products/image_w1024_h1024_product-usb-c-charger-generic.png";
import cable from "@/assets/products/image_w1024_h1024_product-usb-c-cable-generic.png";
import powerbank from "@/assets/products/image_w1024_h1024_product-powerbank-generic.png";
import bag from "@/assets/products/image_w1024_h1024_product-laptop-bag-generic.png";
import mouse from "@/assets/products/image_w1024_h1024_product-mouse-generic.png";

export const assets = {
  heroImg,
};

const EXCHANGE_RATE = 1050; // 1 AED = 1050 UGX

function createProduct(
  id: string,
  name: string,
  category: ProductCategory,
  priceAED: number,
  image: string,
  description: string,
  inStock = true
): Product {
  return {
    id,
    name,
    category,
    priceAED,
    priceUGX: priceAED * EXCHANGE_RATE,
    image,
    description,
    inStock,
  };
}

// --- Templates ---

const laptopTemplates = [
  { name: "MacBook Pro 14 M3", basePrice: 6800, img: macbook14, desc: "Latest M3 chip, Space Black, 14-inch XDR." },
  { name: "MacBook Pro 16 M3 Max", basePrice: 10500, img: macbook14, desc: "Ultimate performance, 16-inch display." },
  { name: "MacBook Air 13 M2", basePrice: 4200, img: ultrabook13, desc: "Ultra-thin, Midnight color, 18hr battery." },
  { name: "MacBook Air 15 M2", basePrice: 5100, img: ultrabook13, desc: "Big screen, thin design, 1080p camera." },
  { name: "Dell XPS 13 Plus", basePrice: 5500, img: ultrabook13, desc: "Futuristic design, 4K OLED touch." },
  { name: "Dell XPS 15", basePrice: 7200, img: ultrabook13, desc: "Creator edition, NVIDIA RTX 4050." },
  { name: "HP Spectre x360 14", basePrice: 4800, img: ultrabook13, desc: "2-in-1 convertible, OLED screen." },
  { name: "ASUS ROG Zephyrus G14", basePrice: 5900, img: gaming16, desc: "Compact gaming powerhouse, RTX 4060." },
  { name: "Razer Blade 16", basePrice: 9800, img: gaming16, desc: "Dual-mode mini-LED, RTX 4080." },
  { name: "MSI Raider GE78", basePrice: 8500, img: gaming16, desc: "Desktop replacement, RGB light bar." },
];

const phoneTemplates = [
  { name: "iPhone 15 Pro Max", basePrice: 4600, img: iphonePro, desc: "Titanium design, A17 Pro, 5x Telephoto." },
  { name: "iPhone 15 Pro", basePrice: 4100, img: iphonePro, desc: "Titanium design, A17 Pro, compact size." },
  { name: "iPhone 15", basePrice: 3200, img: iphonePro, desc: "Dynamic Island, A16 Bionic, USB-C." },
  { name: "Samsung S24 Ultra", basePrice: 4500, img: androidFlagship, desc: "Galaxy AI, Titanium, 200MP camera." },
  { name: "Samsung S24 Plus", basePrice: 3700, img: androidFlagship, desc: "Galaxy AI, large QHD+ display." },
  { name: "Google Pixel 8 Pro", basePrice: 3500, img: androidFlagship, desc: "Google AI, best-in-class camera." },
];

const tabletTemplates = [
  { name: "iPad Pro 12.9 M2", basePrice: 4200, img: tabletPro, desc: "Liquid Retina XDR, Apple Pencil Hover." },
  { name: "iPad Air 5 M1", basePrice: 2400, img: tabletPro, desc: "Lightweight, powerful M1 chip." },
  { name: "Samsung Tab S9 Ultra", basePrice: 3800, img: tabletPro, desc: "Massive 14.6-inch AMOLED, S-Pen included." },
  { name: "Samsung Tab S9", basePrice: 2900, img: tabletPro, desc: "Compact 11-inch AMOLED, IP68 water resistance." },
];

const cameraTemplates = [
  { name: "Sony A7 IV Body", basePrice: 8500, img: cameraMirrorless, desc: "33MP Full-frame hybrid camera." },
  { name: "Canon EOS R6 II", basePrice: 8200, img: cameraMirrorless, desc: "Fast 40fps shooting, 4K60p video." },
  { name: "DJI Mini 4 Pro", basePrice: 3200, img: droneCamera, desc: "Under 249g, 4K HDR video, obstacle sensing." },
  { name: "DJI Air 3", basePrice: 4500, img: droneCamera, desc: "Dual-camera system, 46min flight time." },
  { name: "GoPro Hero 12", basePrice: 1400, img: cameraMirrorless, desc: "Rugged action cam, HDR video, stabilization." }, // Placeholder img for action cam if needed, or reuse generic
];

const gamingTemplates = [
  { name: "PlayStation 5 Slim", basePrice: 1800, img: consoleNextGen, desc: "Next-gen gaming, 1TB SSD, Disc Edition." },
  { name: "Xbox Series X", basePrice: 1900, img: consoleNextGen, desc: "Most powerful Xbox, 12 teraflops." },
  { name: "Meta Quest 3", basePrice: 2200, img: vrHeadset, desc: "Mixed reality headset, 4K+ Infinite Display." },
  { name: "Valve Steam Deck OLED", basePrice: 2600, img: consoleNextGen, desc: "Portable PC gaming, HDR OLED screen." }, // Reuse console img for generic handheld
];

const accessoryTemplates = [
  { name: "Apple Watch Ultra 2", price: 2900, img: smartwatchUltra, cat: "Accessories", desc: "Rugged titanium, 36hr battery, cellular." },
  { name: "Apple Watch Series 9", price: 1500, img: smartwatchUltra, cat: "Accessories", desc: "S9 SiP, Double Tap gesture." },
  { name: "Galaxy Watch 6 Classic", price: 1200, img: smartwatchUltra, cat: "Accessories", desc: "Rotating bezel, health tracking." },
  { name: "Sony WH-1000XM5", price: 1100, img: headphonesNoiseCancel, cat: "Accessories", desc: "Industry leading noise canceling." },
  { name: "Bose QC Ultra", price: 1250, img: headphonesNoiseCancel, cat: "Accessories", desc: "Immersive audio mode." },
  { name: "JBL Flip 6", price: 400, img: speakerPortable, cat: "Accessories", desc: "Portable waterproof speaker, bold sound." },
  { name: "UE Boom 3", price: 500, img: speakerPortable, cat: "Accessories", desc: "360-degree sound, waterproof." },
  { name: "Anker 737 PowerBank", price: 450, img: powerbank, cat: "Accessories", desc: "24K mAh, 140W fast charge." },
  { name: "Apple 20W Charger", price: 80, img: charger, cat: "Accessories", desc: "Official USB-C adapter." },
  { name: "USB-C Cable (2m)", price: 50, img: cable, cat: "Accessories", desc: "Braided durable cable." },
  { name: "AirPods Pro 2", price: 850, img: earbuds, cat: "Accessories", desc: "USB-C case, active noise cancellation." },
  { name: "Laptop Backpack", price: 200, img: bag, cat: "Accessories", desc: "Water resistant, fits 15-inch." },
  { name: "Logitech MX Master 3S", price: 350, img: mouse, cat: "Accessories", desc: "Performance wireless mouse." },
];

// --- Generation ---

const generatedProducts: Product[] = [];

// Laptops (variants)
const laptopVariants = [
  { suffix: "16GB/512GB", priceMod: 0 },
  { suffix: "32GB/1TB", priceMod: 1200 },
];
laptopTemplates.forEach((t, i) => {
  laptopVariants.forEach((v, j) => {
    generatedProducts.push(createProduct(`lap-${i}-${j}`, `${t.name} (${v.suffix})`, "Laptops", t.basePrice + v.priceMod, t.img, t.desc));
  });
});

// Phones (variants)
const phoneVariants = [
  { suffix: "256GB", priceMod: 0 },
  { suffix: "512GB", priceMod: 400 },
];
phoneTemplates.forEach((t, i) => {
  phoneVariants.forEach((v, j) => {
    generatedProducts.push(createProduct(`phn-${i}-${j}`, `${t.name} ${v.suffix}`, "Phones", t.basePrice + v.priceMod, t.img, t.desc));
  });
});

// Tablets
const tabletVariants = [
  { suffix: "WiFi", priceMod: 0 },
  { suffix: "5G Cellular", priceMod: 500 },
];
tabletTemplates.forEach((t, i) => {
  tabletVariants.forEach((v, j) => {
    generatedProducts.push(createProduct(`tab-${i}-${j}`, `${t.name} ${v.suffix}`, "Tablets", t.basePrice + v.priceMod, t.img, t.desc));
  });
});

// Cameras & Drones
cameraTemplates.forEach((t, i) => {
  generatedProducts.push(createProduct(`cam-${i}`, t.name, "Cameras", t.basePrice, t.img, t.desc));
  // Add a "Bundle" variant
  generatedProducts.push(createProduct(`cam-${i}-bundle`, `${t.name} + Accessories Kit`, "Cameras", t.basePrice + 300, t.img, t.desc + " Includes bag and extra battery."));
});

// Gaming
gamingTemplates.forEach((t, i) => {
  generatedProducts.push(createProduct(`game-${i}`, t.name, "Gaming", t.basePrice, t.img, t.desc));
  // Add a "Bundle" variant
  generatedProducts.push(createProduct(`game-${i}-bundle`, `${t.name} + Extra Controller`, "Gaming", t.basePrice + 250, t.img, t.desc));
});

// Accessories (Multiplying by colors)
const colors = ["Black", "White", "Silver", "Blue"];
accessoryTemplates.forEach((t, i) => {
  colors.forEach((c, j) => {
    // Only apply colors to items where it makes sense (skip powerbanks/cables maybe, but keeping logic simple for volume)
    generatedProducts.push(createProduct(`acc-${i}-${j}`, `${t.name} - ${c}`, "Accessories", t.price, t.img, t.desc));
  });
});

export const products: Product[] = generatedProducts;
