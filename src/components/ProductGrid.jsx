import { useState, useMemo } from "react";
import { useApp } from "../context/useApp";
import ProductCard from "./ProductCard";

const CATEGORIES = [
  { key: "all", label: "All Products", icon: "🛍️" },
  { key: "phone", label: "Phones", icon: "📱" },
  { key: "laptop", label: "Laptops", icon: "💻" },
  { key: "headphones", label: "Headphones", icon: "🎧" },
  { key: "smartwatch", label: "Watches", icon: "⌚" },
  { key: "tablet", label: "Tablets", icon: "📲" },
  { key: "camera", label: "Cameras", icon: "📷" },
];

/**
 * Responsive product grid with category filtering.
 * Highlights and prioritizes AI-recommended products.
 */
export default function ProductGrid() {
  const { products, recommendations } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");

  // Build a lookup map: product id -> recommendation
  const recMap = useMemo(() => {
    const map = {};
    for (const r of recommendations) {
      map[r.id] = r;
    }
    return map;
  }, [recommendations]);

  // Filter by category
  const filtered = useMemo(() => {
    let list =
      activeCategory === "all"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    // If we have recommendations, sort recommended items to the front
    if (recommendations.length > 0) {
      list.sort((a, b) => {
        const aRec = recMap[a.id] ? 1 : 0;
        const bRec = recMap[b.id] ? 1 : 0;
        return bRec - aRec;
      });
    }

    return list;
  }, [products, activeCategory, recommendations, recMap]);

  return (
    <section className="product-grid-section" id="product-grid-section">
      <div className="product-grid-section__header">
        <h2 className="product-grid-section__title">
          {recommendations.length > 0
            ? `Product Catalog · ${recommendations.length} recommended`
            : "Product Catalog"}
        </h2>
        <span className="product-grid-section__count">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Category filter pills */}
      <div className="category-filters" id="category-filters" role="tablist">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            className={`category-pill ${activeCategory === cat.key ? "category-pill--active" : ""}`}
            onClick={() => setActiveCategory(cat.key)}
            role="tab"
            aria-selected={activeCategory === cat.key}
            id={`filter-${cat.key}`}
          >
            <span className="category-pill__icon">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="product-grid" id="product-grid">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            recommendation={recMap[product.id] || null}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="product-grid__empty">
          <p>No products found in this category.</p>
        </div>
      )}
    </section>
  );
}
