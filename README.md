# Stock Dashboard

A small React dashboard that shows live prices and daily % change for a few stocks (AAPL, TSLA, MSFT, GOOG), pulled from the Finnhub API. Gains show in green and losses in red.

I built it to practice React hooks (`useState`, `useEffect`), working with a real API, and styling with Tailwind.

## Tech

React 18, Vite, Tailwind CSS, Finnhub REST API

## Run it locally

You need Node 18+ and a free API key from [finnhub.io](https://finnhub.io).

```bash
git clone https://github.com/bhawna-alt/stock-dashboard.git
cd stock-dashboard
npm install
cp .env.example .env    # then paste your Finnhub key into .env
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
```

## How it works

- `src/App.jsx` fetches a quote for each symbol in parallel with `Promise.all` and handles loading and error states
- `src/components/StockTable.jsx` renders the table and colors the % change
- The API key comes from `.env` (`VITE_FINNHUB_API_KEY`), which is git-ignored so the key never ends up in the repo

## Ideas for later

- Let users add or remove symbols
- Refresh prices automatically every minute
- Add a small price chart for each stock
