"use client";
import { useState, FormEvent } from "react";
import { CostCategory, AppView } from "../lib/types";

interface InventoryViewProps {
  costCategories: CostCategory[];
  setCostCategories: (cats: CostCategory[]) => void;
  setView: (view: AppView) => void;
}

export default function InventoryView({
  costCategories,
  setCostCategories,
  setView,
}: InventoryViewProps) {
  const [activeTab, setActiveTab] = useState<"Raw Materials" | "Production" | "Overhead & Wastage">("Raw Materials");
  const [newItemName, setNewItemName] = useState("");
  const [newItemCost, setNewItemCost] = useState<number | "">("");
  const [isAdding, setIsAdding] = useState(false);

  const handleRateChange = (categoryName: string, componentName: string, newRate: number) => {
    const updated = costCategories.map((cat) => {
      if (cat.category === categoryName) {
        const updatedComponents = cat.components.map((comp) => comp.name === componentName ? { ...comp, cost: Math.max(0, newRate) } : comp);
        return { ...cat, components: updatedComponents, total: updatedComponents.reduce((sum, item) => sum + item.cost, 0) };
      }
      return cat;
    });
    setCostCategories(updated);
  };

  const handleAddNewItem = (e: FormEvent) => {
    e.preventDefault();
    if (!newItemName || newItemCost === "") return;
    const updated = costCategories.map((cat) => {
      if (cat.category === activeTab) {
        const updatedComponents = [...cat.components, { name: newItemName, cost: Number(newItemCost) }];
        return { ...cat, components: updatedComponents, total: updatedComponents.reduce((sum, item) => sum + item.cost, 0) };
      }
      return cat;
    });
    setCostCategories(updated);
    setNewItemName("");
    setNewItemCost("");
    setIsAdding(false);
  };

  const handleRemoveItem = (categoryName: string, componentName: string) => {
    const updated = costCategories.map((cat) => {
      if (cat.category === categoryName) {
        const updatedComponents = cat.components.filter((comp) => comp.name !== componentName);
        return { ...cat, components: updatedComponents, total: updatedComponents.reduce((sum, item) => sum + item.cost, 0) };
      }
      return cat;
    });
    setCostCategories(updated);
  };

  const totalCostOfAllThings = costCategories.reduce((sum, cat) => sum + cat.total, 0);

  return (
    <div className="flex-1 flex flex-col gap-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="text-[0.625rem] font-bold text-emerald-600 tracking-wider uppercase mb-1">Owner Master Console</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#041627] m-0">Products & Material Price Ledger</h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">Manage your raw material stock grades, available conversion assets, and directly adjust prices.</p>
        </div>
        <button onClick={() => setView("calculation")} className="px-4 py-2.5 bg-emerald-600 text-white rounded text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-1.5 shadow-sm active:scale-98 shrink-0">
          <span className="material-symbols-outlined text-[0.9375rem]">calculate</span>Go to Cost Engine
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-[3%] shadow-xs space-y-6">
          <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
            {costCategories.map((cat) => (
              <button key={cat.category} onClick={() => { setActiveTab(cat.category); setIsAdding(false); }}
                className={`px-4 py-2.5 font-bold text-xs border-b-2 -mb-px transition-all whitespace-nowrap ${activeTab === cat.category ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-400 hover:text-slate-600"}`}>
                {cat.category}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <h3 className="text-xs font-bold text-[#041627] uppercase tracking-wider">Active Catalog Items in {activeTab}</h3>
              {!isAdding && (
                <button onClick={() => setIsAdding(true)} className="px-2.5 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-[0.6875rem] font-bold transition-all flex items-center gap-1 shrink-0">
                  <span className="material-symbols-outlined text-sm">add_circle</span>Add New Product Thing
                </button>
              )}
            </div>

            {isAdding && (
              <form onSubmit={handleAddNewItem} className="bg-emerald-50/50 border border-emerald-100 p-[3%] rounded-lg space-y-3 animate-slideDown">
                <div className="text-[0.625rem] font-bold text-emerald-700 uppercase tracking-wider border-b border-emerald-100 pb-1">New {activeTab} Component Item details</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[0.5625rem] font-bold text-slate-500 uppercase mb-1">Material/Component Name *</label>
                    <input type="text" required value={newItemName} onChange={(e) => setNewItemName(e.target.value)} placeholder="e.g., Special Kraft Liner (175 gsm)" className="w-full px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs text-[#041627] focus:outline-none focus:ring-1 focus:ring-emerald-600 focus:border-emerald-600" />
                  </div>
                  <div>
                    <label className="block text-[0.5625rem] font-bold text-slate-500 uppercase mb-1">Unit Base Cost (PKR) *</label>
                    <input type="number" step="0.01" required value={newItemCost} onChange={(e) => setNewItemCost(e.target.value === "" ? "" : Number(e.target.value))} placeholder="e.g., 25.50" className="w-full px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs text-[#041627] focus:outline-none focus:ring-1 focus:ring-emerald-600 focus:border-emerald-600" />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setIsAdding(false)} className="px-3 py-1.5 border border-slate-300 rounded text-xs font-semibold text-slate-600 hover:bg-white bg-transparent">Cancel</button>
                  <button type="submit" className="px-3 py-1.5 bg-emerald-600 text-white rounded text-xs font-bold hover:bg-emerald-700">Save to Catalog</button>
                </div>
              </form>
            )}

            <div className="border border-slate-200 rounded-lg overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[30rem]">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-[0.625rem] font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-4">Item Name / Specification Description</th>
                    <th className="py-2.5 px-4 text-center w-[25%]">Price Rate (PKR)</th>
                    <th className="py-2.5 px-4 text-center w-[5rem]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {costCategories.find((cat) => cat.category === activeTab)?.components.map((comp) => (
                    <tr key={comp.name} className="hover:bg-slate-50/60 transition-all">
                      <td className="py-3.5 px-4 font-semibold text-slate-800">{comp.name}</td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <input type="number" step="0.01" value={comp.cost} onChange={(e) => handleRateChange(activeTab, comp.name, Number(e.target.value))} className="w-[5.5rem] px-2 py-1 text-right border border-slate-200 rounded font-mono font-bold text-xs text-slate-800 focus:ring-1 focus:ring-emerald-600 focus:border-emerald-600 bg-white shadow-2xs" />
                          <span className="text-[0.625rem] text-slate-400 font-bold font-mono">PKR</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <button type="button" onClick={() => handleRemoveItem(activeTab, comp.name)} className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition-colors" title="Remove from Catalog">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-[#041627] text-white border border-[#041627] rounded-xl p-[4%] shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="material-symbols-outlined text-emerald-400 text-lg">assessment</span>Interactive Cost Breakdown
            </h3>
            <div className="space-y-4 text-xs">
              <p className="text-slate-400 leading-relaxed font-medium">Below is the calculated default cost composition across all material types in your manufacturing plant:</p>
              <div className="space-y-2.5">
                {costCategories.map((cat) => {
                  const percentage = totalCostOfAllThings > 0 ? (cat.total / totalCostOfAllThings) * 100 : 0;
                  return (
                    <div key={cat.category} className="space-y-1">
                      <div className="flex justify-between font-bold text-[0.6875rem]">
                        <span className="text-slate-300">{cat.category}</span>
                        <span className="font-mono text-emerald-400">₨ {cat.total.toFixed(2)} ({Math.round(percentage)}%)</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-white/10 pt-4 mt-2 flex justify-between items-center">
                <span className="text-slate-300 font-bold uppercase text-[0.625rem]">Total Base Rate:</span>
                <span className="text-lg font-black text-emerald-400 font-mono">₨ {totalCostOfAllThings.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-[4%] shadow-2xs space-y-3">
            <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">info</span>Pricing Guide For Owners
            </h4>
            <ul className="space-y-2 text-xs text-emerald-900 leading-relaxed font-medium list-disc list-inside">
              <li>Changes made here apply dynamically to the manufacturing cost equations.</li>
              <li>You can add a custom sheet grade (e.g., Box Board) or setup fee component.</li>
              <li>Base pricing values are adjusted instantly in real-time. No compilation or DB migration required.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
