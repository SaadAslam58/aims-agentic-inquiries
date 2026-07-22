"use client";
import { useState, useEffect } from "react";
import { SpecData, AppView, CostCategory, MarketVariable } from "../lib/types";
import { initialMarketVariables, top10Cartons } from "../lib/data";

interface CalculationViewProps {
  specData: SpecData;
  setView: (view: AppView) => void;
  sellingPrice: number;
  setSellingPrice: (price: number) => void;
  costCategories: CostCategory[];
  setCostCategories: (cats: CostCategory[]) => void;
}

export default function CalculationView({
  setView,
  costCategories,
  setCostCategories,
}: CalculationViewProps) {
  const [marketRates, setMarketRates] = useState<MarketVariable[]>(initialMarketVariables);
  const [cartons, setCartons] = useState<SpecData[]>(top10Cartons);
  const [finalPrices, setFinalPrices] = useState<{ [sku: string]: number }>({});

  const globalBaseRate = costCategories.reduce((sum, cat) => sum + cat.total, 0);

  const getEstCost = (carton: SpecData) => {
    const volumeDecimeters = (carton.dimensions.length * carton.dimensions.width * carton.dimensions.height) / 1000000;
    const plyMultiplier = carton.plyCount / 3;
    const estCost = volumeDecimeters * (globalBaseRate / 10) * plyMultiplier;
    return Math.max(estCost, 15);
  };

  useEffect(() => {
    const initialFinalPrices: { [sku: string]: number } = {};
    cartons.forEach((carton) => {
      initialFinalPrices[carton.sku] = getEstCost(carton);
    });
    setFinalPrices(initialFinalPrices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFinalPriceChange = (sku: string, newPrice: number) => {
    setFinalPrices(prev => ({ ...prev, [sku]: Math.max(0, newPrice) }));
  };

  const handleTotalPriceChange = (sku: string, newTotal: number, qty: number) => {
    if (qty > 0) {
      setFinalPrices(prev => ({ ...prev, [sku]: Math.max(0, newTotal / qty) }));
    }
  };

  const handleDimensionChange = (sku: string, dim: 'length'|'width'|'height', val: number) => {
    setCartons(prev => {
      const newCartons = [...prev];
      const idx = newCartons.findIndex(c => c.sku === sku);
      if (idx !== -1) {
        const carton = { ...newCartons[idx] };
        carton.dimensions = { ...carton.dimensions, [dim]: Math.max(1, val) };
        newCartons[idx] = carton;
        const newCost = getEstCost(carton);
        setFinalPrices(fp => ({ ...fp, [sku]: newCost }));
      }
      return newCartons;
    });
  };

  const totalContractValue = cartons.reduce((sum, carton) => {
    return sum + (finalPrices[carton.sku] || 0) * carton.forecastQuantity;
  }, 0);

  return (
    <div className="flex-1 overflow-y-auto pr-1 animate-fadeIn flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <p className="text-[0.625rem] font-bold text-emerald-600 tracking-wider uppercase mb-1">Cost Calculation Engine</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#041627] m-0">Batch Quotation Pricing</h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">Review calculated costs and adjust margins/prices for all extracted rows.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => setView("inventory")} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded text-xs font-bold hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm">
            <span className="material-symbols-outlined text-[0.9375rem]">payments</span>Adjust Raw Material Ledger
          </button>
          <button onClick={() => setView("approval")} className="px-4 py-2 bg-emerald-600 text-white rounded text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-1.5 shadow-sm active:scale-98">
            <span className="material-symbols-outlined text-[0.9375rem]">request_quote</span>Generate Quote Draft
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-xs">
        <div className="px-[2%] py-3 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h3 className="text-sm font-bold text-[#041627] flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-lg">table_chart</span>Extracted Sheet Data & Cost Breakdown
          </h3>
          <span className="text-xs font-bold text-slate-500 bg-slate-200/50 px-2.5 py-1 rounded-md shrink-0">Global Base Material Rate: ₨ {globalBaseRate.toFixed(2)}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[55rem]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[0.625rem] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-[1.5%]">Material / SKU</th>
                <th className="py-3 px-[1.5%]">Description</th>
                <th className="py-3 px-[1.5%] text-right">Qty</th>
                <th className="py-3 px-[1.5%]">Dimensions (L x W x H) mm</th>
                <th className="py-3 px-[1.5%] text-right">Est. Mfg Cost (PKR)</th>
                <th className="py-3 px-[1.5%] text-center bg-yellow-50 text-yellow-800">Final Unit Price (PKR)</th>
                <th className="py-3 px-[1.5%] text-right">Total Line Price (PKR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {cartons.map((carton) => {
                const cost = getEstCost(carton);
                const finalPrice = finalPrices[carton.sku] ?? cost;
                const totalPrice = finalPrice * carton.forecastQuantity;
                return (
                  <tr key={carton.sku} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 px-[1.5%] font-mono font-bold text-slate-700">{carton.sku}</td>
                    <td className="py-3 px-[1.5%] font-semibold text-[#041627]">
                      {carton.itemDescription}<span className="block text-[0.5625rem] text-slate-400 font-normal">{carton.plyCount} Ply</span>
                    </td>
                    <td className="py-3 px-[1.5%] text-right font-semibold">{carton.forecastQuantity.toLocaleString()}</td>
                    <td className="py-3 px-[1.5%] font-mono text-slate-500">
                      <div className="flex items-center gap-1">
                        <input type="number" value={carton.dimensions.length} onChange={(e) => handleDimensionChange(carton.sku, 'length', Number(e.target.value))} className="w-[3.5rem] px-1.5 py-1 text-center border border-slate-200 rounded font-mono text-xs focus:ring-1 focus:ring-emerald-600 outline-none bg-white" />
                        <span className="text-slate-400 text-[0.625rem]">x</span>
                        <input type="number" value={carton.dimensions.width} onChange={(e) => handleDimensionChange(carton.sku, 'width', Number(e.target.value))} className="w-[3.5rem] px-1.5 py-1 text-center border border-slate-200 rounded font-mono text-xs focus:ring-1 focus:ring-emerald-600 outline-none bg-white" />
                        <span className="text-slate-400 text-[0.625rem]">x</span>
                        <input type="number" value={carton.dimensions.height} onChange={(e) => handleDimensionChange(carton.sku, 'height', Number(e.target.value))} className="w-[3.5rem] px-1.5 py-1 text-center border border-slate-200 rounded font-mono text-xs focus:ring-1 focus:ring-emerald-600 outline-none bg-white" />
                      </div>
                    </td>
                    <td className="py-3 px-[1.5%] text-right font-mono font-bold text-emerald-600">{cost.toFixed(2)}</td>
                    <td className="py-3 px-[1.5%] text-center bg-yellow-50/50">
                      <input type="number" value={finalPrice.toFixed(2)} onChange={(e) => handleFinalPriceChange(carton.sku, Number(e.target.value))} className="w-[5.5rem] px-2 py-1 text-right border border-yellow-300 rounded font-mono font-bold text-yellow-900 bg-white focus:ring-1 focus:ring-yellow-500 outline-none shadow-2xs" />
                    </td>
                    <td className="py-3 px-[1.5%] text-right bg-blue-50/30">
                      <input type="number" value={totalPrice.toFixed(2)} onChange={(e) => handleTotalPriceChange(carton.sku, Number(e.target.value), carton.forecastQuantity)} className="w-[7rem] px-2 py-1 text-right border border-blue-200 rounded font-mono font-bold text-[#041627] bg-white focus:ring-1 focus:ring-blue-500 outline-none shadow-2xs" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-100 border-t-2 border-slate-300">
                <td colSpan={6} className="py-4 px-[1.5%] text-right font-bold text-slate-700 uppercase tracking-wider text-xs">Estimated Total Contract Value:</td>
                <td className="py-4 px-[1.5%] text-right font-mono font-black text-emerald-700 text-base">₨ {totalContractValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
