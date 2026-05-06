import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RecommendationPanel from "./components/RecommendationPanel";
import ProductGrid from "./components/ProductGrid";
import ApiKeyModal from "./components/ApiKeyModal";
import "./App.css";

/**
 * Root application component.
 * Wraps everything in AppProvider for global state management.
 */
function AppContent() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="app" id="app-root">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />

      <main className="main-content">
        <SearchBar />
        <RecommendationPanel />
        <ProductGrid />
      </main>

      <footer className="footer" id="app-footer">
        <p>
          AI Recommend — Built with React &amp; OpenAI GPT&nbsp;
          <span className="footer__heart">♥</span>
        </p>
        <p className="footer__sub">
          Product data is for demonstration purposes only.
        </p>
      </footer>

      <ApiKeyModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
