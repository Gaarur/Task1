import { useState } from "react";
import { useApp } from "../context/useApp";

export default function ApiKeyModal({ isOpen, onClose }) {
  const { apiKey, setApiKey } = useApp();
  const [inputKey, setInputKey]     = useState(apiKey);
  const [showKey, setShowKey]       = useState(false);
  const [testStatus, setTestStatus] = useState(null);
  const [testMessage, setTestMessage] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    setApiKey(inputKey.trim());
    onClose();
  };

  const handleDemoMode = () => {
    setInputKey("");
    setApiKey("");
    setTestStatus(null);
    onClose();
  };

  const handleTestConnection = async () => {
    if (!inputKey.trim()) return;
    setTestStatus("testing");
    setTestMessage("Testing connection…");
    try {
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${inputKey.trim()}`,
        },
        body: JSON.stringify({
          model: "grok-2-1212",
          messages: [{ role: "user", content: "Hi" }],
          max_tokens: 5,
        }),
      });
      if (response.ok) {
        setTestStatus("success");
        setTestMessage("Connected! Your Grok API key is valid.");
      } else {
        const err = await response.json().catch(() => ({}));
        setTestStatus("error");
        setTestMessage(err?.error?.message || `API returned status ${response.status}`);
      }
    } catch {
      setTestStatus("error");
      setTestMessage("Network error — could not reach xAI API.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} id="api-key-modal-overlay">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="modal-title"
        id="api-key-modal"
      >
        <div className="modal__header">
          <h2 className="modal__title" id="modal-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Grok API Key
          </h2>
          <button className="btn btn--icon btn--ghost" onClick={onClose} aria-label="Close" id="close-modal">✕</button>
        </div>

        <div className="modal__body">
          <p className="modal__description">
            Enter your <strong>xAI Grok API key</strong> to enable AI-powered recommendations.
            Without a key, the app uses <strong>Demo Mode</strong> with smart keyword matching.
          </p>

          <div className="form-group">
            <label className="form-label" htmlFor="api-key-input">Grok API Key</label>
            <div className="input-group">
              <input
                id="api-key-input"
                type={showKey ? "text" : "password"}
                className="form-input"
                placeholder="xai-..."
                value={inputKey}
                onChange={(e) => { setInputKey(e.target.value); setTestStatus(null); }}
              />
              <button
                type="button"
                className="btn btn--icon btn--ghost"
                onClick={() => setShowKey(!showKey)}
                aria-label={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {testStatus && (
            <div className={`modal__test-result modal__test-result--${testStatus}`}>
              {testStatus === "testing" && <span className="spinner spinner--small" />}
              {testStatus === "success" && "✓ "}
              {testStatus === "error"   && "✕ "}
              {testMessage}
            </div>
          )}

          <div className="modal__actions-row">
            <button
              className="btn btn--outline"
              onClick={handleTestConnection}
              disabled={!inputKey.trim() || testStatus === "testing"}
              id="test-connection"
            >
              Test Connection
            </button>
          </div>

          <div className="modal__divider"><span>or</span></div>

          <button className="btn btn--ghost btn--full" onClick={handleDemoMode} id="demo-mode-button">
            Continue in Demo Mode
            <span className="modal__demo-hint">(No API key needed — uses keyword matching)</span>
          </button>
        </div>

        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onClose} id="cancel-modal">Cancel</button>
          <button
            className="btn btn--primary"
            onClick={handleSave}
            disabled={!inputKey.trim()}
            id="save-api-key"
          >
            Save & Connect
          </button>
        </div>
      </div>
    </div>
  );
}
