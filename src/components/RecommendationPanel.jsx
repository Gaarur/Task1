import { useApp } from "../context/useApp";

/**
 * Panel displaying the AI's recommendation summary and status.
 * Appears after a user submits a query.
 */
export default function RecommendationPanel() {
  const { recommendations, aiSummary, isLoading, error, lastQuery, clearRecommendations } =
    useApp();

  // Don't render if there's nothing to show
  if (!isLoading && !aiSummary && !error) return null;

  return (
    <section className="recommendation-panel" id="recommendation-panel">
      {/* Loading state */}
      {isLoading && (
        <div className="recommendation-panel__loading">
          <div className="ai-loader">
            <span className="ai-loader__dot" />
            <span className="ai-loader__dot" />
            <span className="ai-loader__dot" />
          </div>
          <p className="recommendation-panel__loading-text">
            Analyzing your preferences…
          </p>
        </div>
      )}

      {/* Error state */}
      {error && !isLoading && (
        <div className="recommendation-panel__error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <div>
            <p className="recommendation-panel__error-title">Something went wrong</p>
            <p className="recommendation-panel__error-msg">{error}</p>
          </div>
        </div>
      )}

      {/* Success state */}
      {aiSummary && !isLoading && (
        <div className="recommendation-panel__result">
          <div className="recommendation-panel__header">
            <div className="recommendation-panel__ai-tag">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              AI Recommendations
            </div>
            <button
              className="btn btn--ghost btn--small"
              onClick={clearRecommendations}
              id="clear-recommendations"
            >
              Clear
            </button>
          </div>

          {lastQuery && (
            <p className="recommendation-panel__query">
              <span>Your query:</span> "{lastQuery}"
            </p>
          )}

          <p className="recommendation-panel__summary">{aiSummary}</p>

          {recommendations.length > 0 && (
            <div className="recommendation-panel__stats">
              <span className="recommendation-panel__stat">
                <strong>{recommendations.length}</strong> product{recommendations.length !== 1 ? "s" : ""} recommended
              </span>
              <span className="recommendation-panel__hint">
                ↓ Scroll down to see highlighted products
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
