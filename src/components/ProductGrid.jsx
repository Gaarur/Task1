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

export default function ProductGrid() {
  const { products, recommendations, clearRecommendations } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");

  const hasRecommendations = recommendations.length > 0;

  const recMap = useMemo(() => {
    const map = {};
    for (const r of recommendations) map[r.id] = r;
    return map;
  }, [recommendations]);

  const displayList = useMemo(() => {
    if (hasRecommendations) {
      return recommendations
        .map((r) => products.find((p) => p.id === r.id))
        .filter(Boolean);
    }
    return activeCategory === "all"
      ? [...products]
      : products.filter((p) => p.category === activeCategory);
  }, [products, recommendations, hasRecommendations, activeCategory]);

  return (
    <section className="product-grid-section" id="product-grid-section">
      <div className="product-grid-section__header">
        <h2 className="product-grid-section__title">
          {hasRecommendations
            ? `AI Recommendations · ${recommendations.length} found`
            : "Product Catalog"}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span className="product-grid-section__count">
            {displayList.length} product{displayList.length !== 1 ? "s" : ""}
          </span>
          {hasRecommendations && (
            <button
              className="btn btn--ghost btn--small"
              onClick={() => { clearRecommendations(); setActiveCategory("all"); }}
              id="show-all-products"
            >
              Show all products
            </button>
          )}
        </div>
      </div>

      {!hasRecommendations && (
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
      )}

      <div className="product-grid" id="product-grid">
        {displayList.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            recommendation={recMap[product.id] || null}
          />
        ))}
      </div>

      {displayList.length === 0 && (
        <div className="product-grid__empty">
          <p>No products found. Try a different search or category.</p>
        </div>
      )}
    </section>
  );
}
