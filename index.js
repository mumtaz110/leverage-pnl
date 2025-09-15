import React, { useState, useMemo } from "react";

export default function Home() {
  const [capital, setCapital] = useState(100);
  const [entry, setEntry] = useState(0.7460);
  const [exitPrice, setExitPrice] = useState(1.3352);
  const [leverage, setLeverage] = useState(1);

  const results = useMemo(() => {
    const c = Number(capital) || 0;
    const e = Number(entry) || 0;
    const x = Number(exitPrice) || 0;
    const L = Number(leverage) || 1;

    const tokens = e > 0 ? c / e : 0;
    const finalValue = tokens * x;
    const spotProfit = finalValue - c;
    const spotProfitPct = c > 0 ? (spotProfit / c) * 100 : 0;

    const leveragedProfitUSD = spotProfit * L;
    const leveragedTotal = c + leveragedProfitUSD;
    const leveragedProfitPct = (spotProfitPct * L);

    const adverseMoveToWipe = L > 0 ? 100 / L : Infinity;
    const liquidationPriceEstimate = e > 0 && adverseMoveToWipe < 100 ? e * (1 - adverseMoveToWipe / 100) : 0;

    return {
      tokens,
      finalValue: Number(finalValue.toFixed(8)),
      spotProfit: Number(spotProfit.toFixed(8)),
      spotProfitPct: Number(spotProfitPct.toFixed(4)),
      leveragedProfitUSD: Number(leveragedProfitUSD.toFixed(2)),
      leveragedTotal: Number(leveragedTotal.toFixed(2)),
      leveragedProfitPct: Number(leveragedProfitPct.toFixed(2)),
      adverseMoveToWipe: Number(adverseMoveToWipe.toFixed(3)),
      liquidationPriceEstimate: Number(liquidationPriceEstimate.toFixed(8)),
    };
  }, [capital, entry, exitPrice, leverage]);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-lg mt-8">
      <h1 className="text-2xl font-semibold mb-3">Leverage P&L Calculator</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col">
          <span className="text-xs text-gray-700">Capital (USD)</span>
          <input type="number" value={capital} onChange={e => setCapital(e.target.value)} className="mt-1 p-2 rounded-lg border" />
        </label>

        <label className="flex flex-col">
          <span className="text-xs text-gray-700">Entry Price</span>
          <input type="number" step="any" value={entry} onChange={e => setEntry(e.target.value)} className="mt-1 p-2 rounded-lg border" />
        </label>

        <label className="flex flex-col">
          <span className="text-xs text-gray-700">Exit Price (Target)</span>
          <input type="number" step="any" value={exitPrice} onChange={e => setExitPrice(e.target.value)} className="mt-1 p-2 rounded-lg border" />
        </label>

        <label className="flex flex-col">
          <span className="text-xs text-gray-700">Leverage (x)</span>
          <input type="number" min="1" value={leverage} onChange={e => setLeverage(e.target.value)} className="mt-1 p-2 rounded-lg border" />
        </label>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium">Position Summary</h3>
          <p className="text-sm mt-2">Tokens: <strong>{Number(results.tokens.toFixed(6))}</strong></p>
          <p className="text-sm">Final Value (spot): <strong>${results.finalValue}</strong></p>
          <p className="text-sm">Spot Profit: <strong>${results.spotProfit} ({results.spotProfitPct}%)</strong></p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium">Leveraged Outcome</h3>
          <p className="text-sm mt-2">Leveraged Profit (USD): <strong>${results.leveragedProfitUSD}</strong></p>
          <p className="text-sm">Total After Trade: <strong>${results.leveragedTotal}</strong></p>
          <p className="text-sm">Leveraged Return: <strong>{results.leveragedProfitPct}%</strong></p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-300 rounded-lg">
        <p className="text-sm">⚠️ Approx adverse move to wipe capital: <strong>{results.adverseMoveToWipe}%</strong>. Estimated LONG liquidation price: <strong>{results.liquidationPriceEstimate > 0 ? results.liquidationPriceEstimate : '—'}</strong></p>
      </div>
    </div>
  );
}
