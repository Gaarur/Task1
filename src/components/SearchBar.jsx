import { useState } from "react";
import { useApp } from "../context/useApp";

const EXAMPLE_QUERIES = [
  "I want a phone under $500 with a good camera",
  "Best laptop for gaming under $1600",
  "Affordable noise-cancelling headphones",
  "Smartwatch for fitness tracking under $300",
  "Tablet for drawing and note-taking",
  "Mirrorless camera for beginners",
];

export default function SearchBar() {
  const { fetchRecommendations, isLoading, clearRecommendations } = useApp();
  const [query, setQuery] = useState("");
  const [placeholderIdx] = useState(Math.floor(Math.random() * EXAMPLE_QUERIES.length));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && !isLoading) fetchRecommendations(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    clearRecommendations();
  };

  const handleExampleClick = (ex) => {
    setQuery(ex);
    fetchRecommendations(ex);
  };

  return (
    <section className="search-section" id="search-section">
      <div className="search-section__intro">
        <h2 className="search-section__heading">What are you looking for?</h2>
        <p className="search-section__subtext">
          Describe what you need in plain English — your budget, category, must-have features — and we'll find the best matches.
        </p>
      </div>

      <form className="search-bar" onSubmit={handleSubmit} id="search-form">
        <div className="search-bar__input-wrapper">
          <svg className="search-bar__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-bar__input"
            placeholder={EXAMPLE_QUERIES[placeholderIdx]}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
            id="search-input"
            aria-label="Describe your product preferences"
          />
          {query && (
            <button type="button" className="search-bar__clear" onClick={handleClear} aria-label="Clear" id="clear-search">
              ✕
            </button>
          )}
        </div>

        <button
          type="submit"
          className="btn btn--primary search-bar__submit"
          disabled={!query.trim() || isLoading}
          id="search-submit"
        >
          {isLoading ? (
            <span className="btn__loading">
              <span className="spinner spinner--small" />
              Thinking…
            </span>
          ) : (
            "Get Recommendations"
          )}
        </button>
      </form>

      <div className="search-section__examples">
        <span className="search-section__examples-label">Try:</span>
        {EXAMPLE_QUERIES.slice(0, 3).map((ex) => (
          <button key={ex} className="chip" onClick={() => handleExampleClick(ex)} disabled={isLoading} type="button">
            {ex}
          </button>
        ))}
      </div>
    </section>
  );
}
