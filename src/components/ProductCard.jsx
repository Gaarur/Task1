/**
 * Individual product card with glassmorphism effect,
 * rating display, feature tags, and recommendation badge.
 */
export default function ProductCard({ product, recommendation }) {
  const isRecommended = !!recommendation;

  return (
    <article
      className={`product-card ${isRecommended ? "product-card--recommended" : ""}`}
      id={`product-${product.id}`}
    >
      {isRecommended && (
        <div className="product-card__badge" aria-label="AI Recommended">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          AI Pick
        </div>
      )}

      <div className="product-card__image">
        <span className="product-card__emoji" aria-hidden="true">
          {product.image}
        </span>
        <span className="product-card__category">{product.category}</span>
      </div>

      <div className="product-card__body">
        <div className="product-card__header">
          <span className="product-card__brand">{product.brand}</span>
          <div className="product-card__rating" title={`${product.rating} out of 5`}>
            <span className="product-card__stars">
              {"★".repeat(Math.floor(product.rating))}
              {product.rating % 1 >= 0.5 ? "½" : ""}
            </span>
            <span className="product-card__rating-num">{product.rating}</span>
          </div>
        </div>

        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>

        <div className="product-card__features">
          {product.features.slice(0, 3).map((f) => (
            <span key={f} className="tag">
              {f}
            </span>
          ))}
          {product.features.length > 3 && (
            <span className="tag tag--more">+{product.features.length - 3}</span>
          )}
        </div>

        {isRecommended && recommendation.reason && (
          <div className="product-card__reason">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a4 4 0 0 1 4 4c0 1.8-1.2 3.4-3 3.9V22h-2V9.9C9.2 9.4 8 7.8 8 6a4 4 0 0 1 4-4z" />
            </svg>
            <p>{recommendation.reason}</p>
          </div>
        )}
      </div>

      <div className="product-card__footer">
        <span className="product-card__price">${product.price.toLocaleString()}</span>
        <button className="btn btn--outline btn--small" id={`view-product-${product.id}`}>
          View Details
        </button>
      </div>
    </article>
  );
}
