import { useState } from "react";
import { useApp } from "../context/useApp";
import { testApiKey } from "../services/openai";

const PROVIDER_CONFIG = {
  openai: {
    label: "OpenAI",
    placeholder: "sk-...",
    hint: "Get your key at platform.openai.com",
    color: "#10a37f",
  },
  grok: {
    label: "Grok (xAI)",
    placeholder: "xai-...",
    hint: "Get your key at console.x.ai",
    color: "#1d9bf0",
  },
};

export default function ApiKeyModal({ isOpen, onClose }) {
  const { apiKey, provider, setApiKey, setProvider } = useApp();

  const [selectedProvider, setSelectedProvider] = useState(provider);
  const [inputKey, setInputKey]                 = useState(apiKey);
  const [showKey, setShowKey]                   = useState(false);
  const [testStatus, setTestStatus]             = useState(null);
  const [testMessage, setTestMessage]           = useState("");

  if (!isOpen) return null;

  const config = PROVIDER_CONFIG[selectedProvider];

  const handleSave = () => {
    setApiKey(inputKey.trim());
    setProvider(selectedProvider);
    onClose();
  };

  const handleDemoMode = () => {
    setApiKey("");
    setProvider("openai");
    setTestStatus(null);
    onClose();
  };

  const handleProviderChange = (p) => {
    setSelectedProvider(p);
    setInputKey("");
    setTestStatus(null);
  };

  const handleTestConnection = async () => {
    if (!inputKey.trim()) return;
    setTestStatus("testing");
    setTestMessage("Testing connection…");
    try {
      const response = await testApiKey(inputKey.trim(), selectedProvider);
      if (response.ok) {
        setTestStatus("success");
        setTestMessage(`Connected! Your ${config.label} API key is valid.`);
      } else {
        const err = await response.json().catch(() => ({}));
        setTestStatus("error");
        setTestMessage(err?.error?.message || `API returned status ${response.status}`);
      }
    } catch {
      setTestStatus("error");
      setTestMessage("Network error — could not reach the API.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} id="api-key-modal-overlay">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-labelledby="modal-title" id="api-key-modal">

        <div className="modal__header">
          <h2 className="modal__title" id="modal-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            API Configuration
          </h2>
          <button className="btn btn--icon btn--ghost" onClick={onClose} aria-label="Close" id="close-modal">✕</button>
        </div>

        <div className="modal__body">
          <p className="modal__description">
            Choose your AI provider and enter an API key, or continue in Demo Mode using smart keyword matching.
          </p>

          {/* Provider selector */}
          <div className="provider-selector">
            {Object.entries(PROVIDER_CONFIG).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                className={`provider-btn ${selectedProvider === key ? "provider-btn--active" : ""}`}
                onClick={() => handleProviderChange(key)}
                id={`provider-${key}`}
              >
                <span className="provider-btn__label">{cfg.label}</span>
              </button>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="api-key-input">
              {config.label} API Key
            </label>
            <div className="input-group">
              <input
                id="api-key-input"
                type={showKey ? "text" : "password"}
                className="form-input"
                placeholder={config.placeholder}
                value={inputKey}
                onChange={(e) => { setInputKey(e.target.value); setTestStatus(null); }}
              />
              <button type="button" className="btn btn--icon btn--ghost" onClick={() => setShowKey(!showKey)} aria-label={showKey ? "Hide key" : "Show key"}>
                {showKey ? "🙈" : "👁️"}
              </button>
            </div>
            <p className="form-hint">{config.hint}</p>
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
          <button className="btn btn--primary" onClick={handleSave} disabled={!inputKey.trim()} id="save-api-key">
            Save & Connect
          </button>
        </div>

      </div>
    </div>
  );
}
