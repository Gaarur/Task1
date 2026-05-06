import { createContext, useContext, useState, useCallback } from "react";
import products from "../data/products";
import { getRecommendations, getMockRecommendations } from "../services/openai";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [apiKey, setApiKey]                   = useState("");
  const [provider, setProvider]               = useState("openai");
  const [recommendations, setRecommendations] = useState([]);
  const [aiSummary, setAiSummary]             = useState("");
  const [isLoading, setIsLoading]             = useState(false);
  const [error, setError]                     = useState(null);
  const [lastQuery, setLastQuery]             = useState("");

  const isDemoMode = !apiKey.trim();

  const fetchRecommendations = useCallback(
    async (query) => {
      if (!query.trim()) return;
      setIsLoading(true);
      setError(null);
      setLastQuery(query);
      try {
        const result = isDemoMode
          ? await getMockRecommendations(query, products)
          : await getRecommendations(query, products, apiKey, provider);
        setRecommendations(result.recommendations);
        setAiSummary(result.summary);
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
        setRecommendations([]);
        setAiSummary("");
      } finally {
        setIsLoading(false);
      }
    },
    [apiKey, provider, isDemoMode]
  );

  const clearRecommendations = useCallback(() => {
    setRecommendations([]);
    setAiSummary("");
    setError(null);
    setLastQuery("");
  }, []);

  return (
    <AppContext.Provider
      value={{
        products,
        apiKey,
        provider,
        recommendations,
        aiSummary,
        isLoading,
        error,
        isDemoMode,
        lastQuery,
        setApiKey,
        setProvider,
        fetchRecommendations,
        clearRecommendations,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
