export type ProductCategory =
  | "All"
  | "Audio"
  | "Keyboards"
  | "Workspace"
  | "Wearables"
  | "Power & Docks";

export type ArtworkKind =
  | "headphones"
  | "keyboard"
  | "earbuds"
  | "lightbar"
  | "watch"
  | "charger"
  | "mouse"
  | "webcam"
  | "stand"
  | "hub"
  | "deskmat"
  | "speaker";

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  badge?: "Bestseller" | "New" | "Limited" | "Editor's Pick";
  artwork: ArtworkKind;
  variants: ProductVariant[];
  description: string;
  specs: { label: string; value: string }[];
  tags: string[];
}

export interface PromoCode {
  code: string;
  label: string;
  type: "percent" | "shipping";
  value: number;
  minSubtotal?: number;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Audio",
  "Keyboards",
  "Workspace",
  "Wearables",
  "Power & Docks",
];

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_FEE = 14;
export const TAX_RATE = 0.08;

export const PROMO_CODES: PromoCode[] = [
  {
    code: "FLOW10",
    label: "10% off your entire order",
    type: "percent",
    value: 10,
  },
  {
    code: "SAVE20",
    label: "20% off orders over $200",
    type: "percent",
    value: 20,
    minSubtotal: 200,
  },
  {
    code: "FREESHIP",
    label: "Free express shipping",
    type: "shipping",
    value: 100,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "aether-studio-pro",
    slug: "aether-studio-pro",
    name: "Aether Studio Pro ANC",
    tagline: "Spatial acoustic headphones with 50-hour battery",
    category: "Audio",
    price: 329,
    compareAtPrice: 399,
    rating: 4.9,
    reviewCount: 418,
    inStock: true,
    badge: "Bestseller",
    artwork: "headphones",
    variants: [
      { name: "Obsidian Matte", hex: "#1e293b" },
      { name: "Indigo Mist", hex: "#4f46e5" },
      { name: "Silver Titanium", hex: "#94a3b8" },
    ],
    description:
      "Precision-tuned 45mm titanium drivers paired with adaptive hybrid noise cancellation and lossless USB-C studio audio.",
    specs: [
      { label: "Battery Life", value: "50 hrs (ANC on)" },
      { label: "Connectivity", value: "Bluetooth 5.4 + USB-C Lossless" },
      { label: "Weight", value: "268 g anodized aluminum" },
      { label: "Warranty", value: "2-Year CartFlow Care" },
    ],
    tags: ["wireless", "anc", "studio", "headphones", "bluetooth"],
  },
  {
    id: "keycraft-75-pro",
    slug: "keycraft-75-pro",
    name: "KeyCraft 75% Aluminum",
    tagline: "Hot-swappable gasket-mount mechanical keyboard",
    category: "Keyboards",
    price: 189,
    compareAtPrice: 229,
    rating: 4.8,
    reviewCount: 276,
    inStock: true,
    badge: "Editor's Pick",
    artwork: "keyboard",
    variants: [
      { name: "Slate Graphite", hex: "#334155" },
      { name: "Electric Violet", hex: "#6366f1" },
      { name: "Warm Sand", hex: "#d6c5b3" },
    ],
    description:
      "CNC-machined 6063 aluminum chassis with acoustic poron dampening, rotary encoder knob, and QMK/VIA programmability.",
    specs: [
      { label: "Layout", value: "75% Compact (82 Keys + Knob)" },
      { label: "Switches", value: "Factory-lubed Tactile Linear" },
      { label: "Tri-Mode", value: "2.4GHz / BT 5.3 / USB-C" },
      { label: "Battery", value: "4000 mAh rechargeable" },
    ],
    tags: ["mechanical", "keyboard", "qmk", "wireless", "cnc"],
  },
  {
    id: "pulse-buds-air",
    slug: "pulse-buds-air",
    name: "Pulse Buds Air 2",
    tagline: "Featherweight ANC earbuds with multipoint sync",
    category: "Audio",
    price: 149,
    compareAtPrice: 179,
    rating: 4.7,
    reviewCount: 312,
    inStock: true,
    badge: "New",
    artwork: "earbuds",
    variants: [
      { name: "Arctic White", hex: "#cbd5e1" },
      { name: "Midnight Ink", hex: "#1e1b4b" },
      { name: "Sky Cobalt", hex: "#0ea5e9" },
    ],
    description:
      "Pocketable wireless earbuds engineered for crystal-clear calls with 6-mic AI beam-forming and Qi2 wireless charging case.",
    specs: [
      { label: "Playtime", value: "8 hrs + 28 hrs case" },
      { label: "Water Resistance", value: "IPX5 sweat & rain proof" },
      { label: "Latency", value: "48ms low-latency mode" },
      { label: "Charging", value: "USB-C & Qi2 MagSafe" },
    ],
    tags: ["earbuds", "audio", "portable", "anc"],
  },
  {
    id: "lumen-bar-halo",
    slug: "lumen-bar-halo",
    name: "LumenBar Halo Monitor Light",
    tagline: "Zero-glare asymmetric desk bar with wireless puck",
    category: "Workspace",
    price: 119,
    rating: 4.9,
    reviewCount: 194,
    inStock: true,
    badge: "Bestseller",
    artwork: "lightbar",
    variants: [
      { name: "Space Black", hex: "#18181b" },
      { name: "Brushed Silver", hex: "#94a3b8" },
    ],
    description:
      "Illuminates your desk without screen glare using Ra97 full-spectrum LEDs, ambient rear bias glow, and a machined rotary puck.",
    specs: [
      { label: "Color Accuracy", value: "CRI Ra97+ (2700K–6500K)" },
      { label: "Control", value: "2.4GHz Wireless Aluminum Dial" },
      { label: "Mount", value: "Weighted clamp (curved & flat)" },
      { label: "Power", value: "USB-C 5V / 2A" },
    ],
    tags: ["lighting", "desk", "monitor", "workspace", "ergonomic"],
  },
  {
    id: "chrono-s4-titanium",
    slug: "chrono-s4-titanium",
    name: "Chrono S4 Titanium Watch",
    tagline: "AMOLED health & recovery timepiece with 12-day battery",
    category: "Wearables",
    price: 279,
    compareAtPrice: 319,
    rating: 4.8,
    reviewCount: 163,
    inStock: true,
    badge: "Limited",
    artwork: "watch",
    variants: [
      { name: "Grade-5 Titanium", hex: "#64748b" },
      { name: "Stealth Black", hex: "#0f172a" },
      { name: "Emerald Strap", hex: "#10b981" },
    ],
    description:
      "Sapphire crystal AMOLED display, dual-band GPS, continuous HRV & sleep staging, wrapped in a featherlight titanium case.",
    specs: [
      { label: "Display", value: '1.43" 1000-nit LTPO AMOLED' },
      { label: "Battery", value: "Up to 12 days typical use" },
      { label: "Water Rating", value: "5 ATM / 50 meters" },
      { label: "Sensors", value: "Optical HR, SpO2, Dual-GPS" },
    ],
    tags: ["watch", "wearable", "fitness", "titanium", "amoled"],
  },
  {
    id: "voltcore-140w-gan",
    slug: "voltcore-140w-gan",
    name: "VoltCore 140W GaN Station",
    tagline: "4-port PD 3.1 desktop charger with live wattage OLED",
    category: "Power & Docks",
    price: 94,
    compareAtPrice: 115,
    rating: 4.9,
    reviewCount: 241,
    inStock: true,
    artwork: "charger",
    variants: [
      { name: "Graphite Core", hex: "#27272a" },
      { name: "Indigo Edition", hex: "#4338ca" },
    ],
    description:
      "Power a 16-inch laptop, tablet, and phone simultaneously with real-time per-port wattage telemetry on a crisp OLED screen.",
    specs: [
      { label: "Max Output", value: "140W USB-C PD 3.1 EPR" },
      { label: "Ports", value: "3× USB-C + 1× USB-A" },
      { label: "Telemetry", value: "Live OLED power monitor" },
      { label: "Safety", value: "Active GaN thermal guard" },
    ],
    tags: ["charger", "gan", "usb-c", "power", "travel"],
  },
  {
    id: "glide-ergo-mouse",
    slug: "glide-ergo-mouse",
    name: "Glide Pro Wireless Mouse",
    tagline: "Sculpted 64g productivity mouse with MagScroll wheel",
    category: "Workspace",
    price: 89,
    rating: 4.7,
    reviewCount: 185,
    inStock: true,
    artwork: "mouse",
    variants: [
      { name: "Matte Charcoal", hex: "#1f2937" },
      { name: "Cloud Gray", hex: "#cbd5e1" },
      { name: "Cobalt Accent", hex: "#2563eb" },
    ],
    description:
      "Silent optical switches, dual-axis MagScroll wheel, and seamless 3-device switching for effortless all-day engineering work.",
    specs: [
      { label: "Sensor", value: "8,000 DPI track-on-glass" },
      { label: "Battery", value: "70 days per USB-C charge" },
      { label: "Multi-Host", value: "Pair up to 3 devices" },
      { label: "Weight", value: "64 grams balanced" },
    ],
    tags: ["mouse", "ergonomic", "wireless", "productivity"],
  },
  {
    id: "lens-4k-studio",
    slug: "lens-4k-studio",
    name: "Lens 4K HDR Studio Cam",
    tagline: "Sony STARVIS sensor webcam with magnetic privacy cap",
    category: "Workspace",
    price: 169,
    compareAtPrice: 199,
    rating: 4.6,
    reviewCount: 129,
    inStock: true,
    badge: "New",
    artwork: "webcam",
    variants: [
      { name: "Anodized Black", hex: "#0f172a" },
      { name: "Slate Silver", hex: "#64748b" },
    ],
    description:
      "DSLR-inspired low-light clarity for client calls and livestreams with hardware phase-detect autofocus and dual studio mics.",
    specs: [
      { label: "Resolution", value: "4K @ 30fps / 1080p @ 60fps" },
      { label: "Sensor", value: '1/1.8" Sony STARVIS CMOS' },
      { label: "Field of View", value: "Adjustable 65°–90°" },
      { label: "Mount", value: "1/4″ tripod & monitor clip" },
    ],
    tags: ["webcam", "4k", "video", "remote work", "studio"],
  },
  {
    id: "elevate-dock-stand",
    slug: "elevate-dock-stand",
    name: "Elevate Aluminum Stand",
    tagline: "Unibody laptop riser with hidden cable pass-through",
    category: "Workspace",
    price: 68,
    rating: 4.8,
    reviewCount: 208,
    inStock: true,
    artwork: "stand",
    variants: [
      { name: "Space Gray", hex: "#475569" },
      { name: "Raw Silver", hex: "#cbd5e1" },
    ],
    description:
      "Bead-blasted solid aluminum riser that lifts your laptop to ergonomic eye level while improving airflow and hiding cables.",
    specs: [
      { label: "Compatibility", value: '13" to 17" laptops' },
      { label: "Material", value: "4mm CNC anodized aluminum" },
      { label: "Grip", value: "Silicone anti-slip pads" },
      { label: "Load Capacity", value: "Up to 8 kg" },
    ],
    tags: ["stand", "laptop", "aluminum", "ergonomic"],
  },
  {
    id: "nexus-thunderbolt-hub",
    slug: "nexus-thunderbolt-hub",
    name: "Nexus 12-in-1 TB4 Dock",
    tagline: "Single-cable dual 4K display & 2.5GbE workstation hub",
    category: "Power & Docks",
    price: 219,
    compareAtPrice: 259,
    rating: 4.8,
    reviewCount: 152,
    inStock: true,
    badge: "Editor's Pick",
    artwork: "hub",
    variants: [
      { name: "Gunmetal Gray", hex: "#334155" },
      { name: "Obsidian Black", hex: "#18181b" },
    ],
    description:
      "Turn one Thunderbolt 4 port into a complete studio desk with 96W host charging, UHS-II SD reader, and 2.5Gbps Ethernet.",
    specs: [
      { label: "Display Support", value: "Dual 4K @ 60Hz or Single 8K" },
      { label: "Host Power", value: "96W USB-C Power Delivery" },
      { label: "Networking", value: "2.5 Gigabit Ethernet RJ45" },
      { label: "Bandwidth", value: "40 Gbps Thunderbolt 4" },
    ],
    tags: ["dock", "thunderbolt", "hub", "usb-c", "workstation"],
  },
  {
    id: "feltcraft-desk-mat",
    slug: "feltcraft-desk-mat",
    name: "FeltCraft Merino Desk Mat",
    tagline: "Water-repellent wool felt pad with stitched leather edge",
    category: "Workspace",
    price: 54,
    rating: 4.7,
    reviewCount: 147,
    inStock: true,
    artwork: "deskmat",
    variants: [
      { name: "Heather Charcoal", hex: "#3f3f46" },
      { name: "Nordic Slate", hex: "#475569" },
      { name: "Forest Moss", hex: "#065f46" },
    ],
    description:
      "Defines your workspace with warm merino wool texture, natural acoustic dampening for keyboards, and grippy cork backing.",
    specs: [
      { label: "Dimensions", value: "900 × 400 × 4 mm (XL)" },
      { label: "Surface", value: "100% Merino wool felt" },
      { label: "Backing", value: "Natural anti-slip cork" },
      { label: "Care", value: "Spill-resistant coating" },
    ],
    tags: ["desk mat", "felt", "workspace", "minimal"],
  },
  {
    id: "sonic-mini-monitor",
    slug: "sonic-mini-monitor",
    name: "Sonic Cube Studio Speaker",
    tagline: "Compact acoustic desktop monitor with DSP room tuning",
    category: "Audio",
    price: 249,
    compareAtPrice: 289,
    rating: 4.9,
    reviewCount: 98,
    inStock: false,
    badge: "Limited",
    artwork: "speaker",
    variants: [
      { name: "Matte Onyx", hex: "#18181b" },
      { name: "Indigo Knit", hex: "#3730a3" },
    ],
    description:
      "Room-filling balanced sound in a minimalist acoustic enclosure—currently restocking for next batch release.",
    specs: [
      { label: "Amplifier", value: "60W Class-D bi-amped" },
      { label: "Inputs", value: "USB-C DAC, Optical, BT 5.3" },
      { label: "Frequency", value: "48 Hz – 22 kHz (±2dB)" },
      { label: "Status", value: "Restocking soon" },
    ],
    tags: ["speaker", "audio", "studio", "desktop"],
  },
];
