/**
 * Product catalog for the AI Recommendation System.
 * Each product has a unique ID, descriptive metadata, and feature tags
 * that the AI uses for intelligent matching.
 */

const products = [
  // ─── Phones ────────────────────────────────────────
  {
    id: 1,
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    category: "phone",
    price: 1299,
    rating: 4.8,
    description:
      "Flagship smartphone with S Pen, titanium frame, and the most powerful Galaxy camera ever.",
    features: ["200MP camera", "S Pen", "Titanium build", "Snapdragon 8 Gen 3", "5000mAh battery"],
    image: "📱",
  },
  {
    id: 2,
    name: "iPhone 15",
    brand: "Apple",
    category: "phone",
    price: 799,
    rating: 4.7,
    description:
      "Dynamic Island, 48MP camera system, and the powerful A16 Bionic chip in a gorgeous design.",
    features: ["Dynamic Island", "48MP camera", "A16 Bionic", "USB-C", "Ceramic Shield"],
    image: "📱",
  },
  {
    id: 3,
    name: "Pixel 8",
    brand: "Google",
    category: "phone",
    price: 449,
    rating: 4.5,
    description:
      "Google's AI-powered phone with the best camera in its price range and 7 years of updates.",
    features: ["AI photo editing", "Tensor G3", "7yr updates", "Night Sight", "Call screening"],
    image: "📱",
  },
  {
    id: 4,
    name: "OnePlus 12",
    brand: "OnePlus",
    category: "phone",
    price: 799,
    rating: 4.4,
    description:
      "Blazing-fast performance with Hasselblad camera tuning and 100W superfast charging.",
    features: ["100W charging", "Hasselblad camera", "Snapdragon 8 Gen 3", "120Hz AMOLED", "5400mAh"],
    image: "📱",
  },

  // ─── Laptops ───────────────────────────────────────
  {
    id: 5,
    name: "MacBook Air M3",
    brand: "Apple",
    category: "laptop",
    price: 1099,
    rating: 4.9,
    description:
      "Supercharged by M3 chip. Impossibly thin design with up to 18 hours of battery life.",
    features: ["M3 chip", "18hr battery", "Fanless", "Liquid Retina", "8GB unified memory"],
    image: "💻",
  },
  {
    id: 6,
    name: "ThinkPad X1 Carbon",
    brand: "Lenovo",
    category: "laptop",
    price: 1449,
    rating: 4.6,
    description:
      "Legendary business laptop: ultra-light carbon fiber build with best-in-class keyboard.",
    features: ["Carbon fiber", "Intel Core Ultra", "14\" 2.8K OLED", "MIL-STD tested", "1.24kg"],
    image: "💻",
  },
  {
    id: 7,
    name: "ROG Strix G16",
    brand: "ASUS",
    category: "laptop",
    price: 1599,
    rating: 4.5,
    description:
      "Gaming powerhouse with RTX 4070, 240Hz display, and advanced cooling technology.",
    features: ["RTX 4070", "240Hz display", "Intel i9", "ROG cooling", "Per-key RGB"],
    image: "💻",
  },
  {
    id: 8,
    name: "Acer Aspire 5",
    brand: "Acer",
    category: "laptop",
    price: 549,
    rating: 4.2,
    description:
      "Affordable everyday laptop with solid specs for work, study, and casual entertainment.",
    features: ["Intel Core i5", "8GB RAM", "512GB SSD", "15.6\" FHD", "Fingerprint reader"],
    image: "💻",
  },

  // ─── Headphones ────────────────────────────────────
  {
    id: 9,
    name: "AirPods Pro 2",
    brand: "Apple",
    category: "headphones",
    price: 249,
    rating: 4.8,
    description:
      "Adaptive Audio, personalized spatial audio, and up to 2x more noise cancellation.",
    features: ["Active noise cancellation", "Adaptive Audio", "Spatial Audio", "USB-C", "6hr battery"],
    image: "🎧",
  },
  {
    id: 10,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "headphones",
    price: 349,
    rating: 4.7,
    description:
      "Industry-leading noise cancellation with 30-hour battery and crystal-clear calls.",
    features: ["Best-in-class ANC", "30hr battery", "Multipoint", "LDAC", "Speak-to-Chat"],
    image: "🎧",
  },
  {
    id: 11,
    name: "JBL Tune 510BT",
    brand: "JBL",
    category: "headphones",
    price: 49,
    rating: 4.1,
    description:
      "Wireless on-ear headphones with JBL Pure Bass sound and 40 hours of battery life.",
    features: ["JBL Pure Bass", "40hr battery", "Lightweight", "Foldable", "Multi-point"],
    image: "🎧",
  },
  {
    id: 12,
    name: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "headphones",
    price: 429,
    rating: 4.6,
    description:
      "Immersive audio with world-class noise cancellation and luxurious comfort for all-day wear.",
    features: ["CustomTune ANC", "Immersive Audio", "24hr battery", "Bluetooth 5.3", "Premium comfort"],
    image: "🎧",
  },

  // ─── Smartwatches ──────────────────────────────────
  {
    id: 13,
    name: "Apple Watch Series 9",
    brand: "Apple",
    category: "smartwatch",
    price: 399,
    rating: 4.7,
    description:
      "The most powerful Apple Watch with S9 chip, double-tap gesture, and brighter display.",
    features: ["S9 chip", "Double tap", "Always-On Retina", "Blood oxygen", "Crash detection"],
    image: "⌚",
  },
  {
    id: 14,
    name: "Galaxy Watch 6",
    brand: "Samsung",
    category: "smartwatch",
    price: 299,
    rating: 4.4,
    description:
      "Sleek smartwatch with advanced health monitoring and Wear OS integration.",
    features: ["BioActive sensor", "Sapphire crystal", "Wear OS", "Sleep coaching", "Body composition"],
    image: "⌚",
  },
  {
    id: 15,
    name: "Fitbit Charge 6",
    brand: "Fitbit",
    category: "smartwatch",
    price: 159,
    rating: 4.3,
    description:
      "Advanced fitness tracker with Google Maps, YouTube Music, and comprehensive health metrics.",
    features: ["Google integration", "ECG app", "SpO2", "7-day battery", "40+ exercise modes"],
    image: "⌚",
  },

  // ─── Tablets ───────────────────────────────────────
  {
    id: 16,
    name: "iPad Air M2",
    brand: "Apple",
    category: "tablet",
    price: 599,
    rating: 4.8,
    description:
      "Powerful and versatile with M2 chip, 11-inch Liquid Retina display, and Apple Pencil support.",
    features: ["M2 chip", "11\" Liquid Retina", "Apple Pencil Pro", "Wi-Fi 6E", "Touch ID"],
    image: "📲",
  },
  {
    id: 17,
    name: "Samsung Galaxy Tab S9",
    brand: "Samsung",
    category: "tablet",
    price: 449,
    rating: 4.5,
    description:
      "Premium Android tablet with AMOLED display, S Pen included, and IP68 water resistance.",
    features: ["AMOLED display", "S Pen included", "IP68", "Snapdragon 8 Gen 2", "DeX mode"],
    image: "📲",
  },
  {
    id: 18,
    name: "Amazon Fire HD 10",
    brand: "Amazon",
    category: "tablet",
    price: 139,
    rating: 4.0,
    description:
      "Affordable 10-inch tablet for streaming, reading, and everyday entertainment.",
    features: ["10.1\" FHD", "3GB RAM", "13hr battery", "Alexa built-in", "USB-C"],
    image: "📲",
  },

  // ─── Cameras ───────────────────────────────────────
  {
    id: 19,
    name: "Sony Alpha a7 IV",
    brand: "Sony",
    category: "camera",
    price: 2499,
    rating: 4.8,
    description:
      "Full-frame mirrorless camera with 33MP sensor, 4K 60p video, and real-time tracking AF.",
    features: ["33MP full-frame", "4K 60p", "Real-time AF", "5-axis IBIS", "759 AF points"],
    image: "📷",
  },
  {
    id: 20,
    name: "Canon EOS R50",
    brand: "Canon",
    category: "camera",
    price: 679,
    rating: 4.4,
    description:
      "Compact mirrorless for creators — easy-to-use with advanced autofocus and 4K video.",
    features: ["24.2MP APS-C", "4K video", "Eye detect AF", "Wi-Fi/BT", "Lightweight body"],
    image: "📷",
  },
];

export default products;
