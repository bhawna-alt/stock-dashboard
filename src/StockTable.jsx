// src/components/StockTable.jsx
export default function StockTable({ stocks }) {
  return (
    <table className="min-w-full border border-gray-200">
      <thead>
        <tr className="bg-gray-100">
          <th className="py-2 px-4 text-left">Symbol</th>
          <th className="py-2 px-4 text-left">Price</th>
          <th className="py-2 px-4 text-left">% Change</th>
        </tr>
      </thead>
      <tbody>
        {stocks.map((stock) => (
          <tr key={stock.symbol} className="border-t">
            <td className="py-2 px-4">{stock.symbol}</td>
            <td className="py-2 px-4">${stock.price.toFixed(2)}</td>
            <td
              className={`py-2 px-4 ${
                stock.changePercent >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {stock.changePercent.toFixed(2)}%
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
