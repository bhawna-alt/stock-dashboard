
// src/App.jsx
import { useState, useEffect } from "react";
import StockTable from "./components/StockTable";

const API_KEY = "YOUR_API_KEY"; // get from Finnhub
const symbols = ["AAPL", "TSLA", "MSFT", "GOOG"];

export default function App() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStocks() {
      try {
        const promises = symbols.map(async (symbol) => {
          const res = await fetch(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
          );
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
      } finally {
        setLoading(false);
      }
    }

    fetchStocks();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Stock Price Dashboard</h1>
      <StockTable stocks={stocks} />
    </div>
  );
}
