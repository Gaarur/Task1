import { useApp } from "../context/useApp";

export default function Header({ onOpenSettings }) {
  const { isDemoMode, provider } = useApp();

  const providerLabel = {
    openai: "OpenAI",
    grok: "Grok",
  };

  return (
    <header className="header" id="app-header">
      <div className="header__inner">
        <div className="header__brand">
          <div className="header__logo" aria-hidden="true">✦</div>
          <div>
            <h1 className="header__title">AI <span>Recommend</span></h1>
            <p className="header__tagline">Smart product discovery powered by AI</p>
          </div>
        </div>

        <div className="header__actions">
          {isDemoMode ? (
            <span className="badge badge--demo" id="demo-badge">Demo Mode</span>
          ) : (
            <span className="badge badge--provider" id="provider-badge">
              {providerLabel[provider] || "AI"} Active
            </span>
          )}
          <button className="btn btn--icon" onClick={onOpenSettings} aria-label="Open settings" id="settings-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
