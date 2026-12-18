
// src/App.jsx
import { useState, useEffect } from "react";
import StockTable from "./components/StockTable";

// free key from https://finnhub.io, set in .env (see .env.example)
const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const symbols = ["AAPL", "TSLA", "MSFT", "GOOG"];

export default function App() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStocks() {
      if (!API_KEY) {
        setError("Missing API key. Copy .env.example to .env and add your Finnhub key.");
        setLoading(false);
        return;
      }
      try {
        const promises = symbols.map(async (symbol) => {
          const res = await fetch(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
          );
          if (!res.ok) throw new Error(`${symbol}: HTTP ${res.status}`);
          const data = await res.json();
          return {
            symbol,
            price: data.c,
            changePercent: data.dp,
          };
        });
        const results = await Promise.all(promises);
        setStocks(results);
      } catch (error) {
        console.error("Failed to fetch stocks:", error);
        setError("Couldn't load stock prices. Check your API key or try again in a minute.");
      } finally {
        setLoading(false);
      }
    }

    fetchStocks();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-600">{error}</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Stock Price Dashboard</h1>
      <StockTable stocks={stocks} />
    </div>
  );
}
