"use client";
import { useState, useEffect } from "react";
import { SpecData, AppView, Inquiry } from "../lib/types";
import { top10Cartons } from "../lib/data";

interface ExtractionViewProps {
  selectedInquiry: Inquiry;
  specData: SpecData;
  setSpecData: (specs: SpecData) => void;
  setView: (view: AppView) => void;
}

export default function ExtractionView({
  selectedInquiry,
  specData,
  setSpecData,
  setView,
}: ExtractionViewProps) {
  const [isExtracted, setIsExtracted] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [localSku, setLocalSku] = useState(specData.sku);
  const [localTitle, setLocalTitle] = useState(specData.itemDescription);
  const [localLength, setLocalLength] = useState(specData.dimensions.length);
  const [localWidth, setLocalWidth] = useState(specData.dimensions.width);
  const [localHeight, setLocalHeight] = useState(specData.dimensions.height);
  const [localQuantity, setLocalQuantity] = useState(specData.forecastQuantity);
  const [localTargetDate, setLocalTargetDate] = useState(specData.targetDate);
  const [localComposition, setLocalComposition] = useState(specData.materialComposition.text);
  const [localOuter, setLocalOuter] = useState(specData.materialComposition.outer);
  const [localInner, setLocalInner] = useState(specData.materialComposition.inner);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [extractionStep, setExtractionStep] = useState("");

  useEffect(() => {
    setLocalSku(specData.sku);
    setLocalTitle(specData.itemDescription);
    setLocalLength(specData.dimensions.length);
    setLocalWidth(specData.dimensions.width);
    setLocalHeight(specData.dimensions.height);
    setLocalQuantity(specData.forecastQuantity);
    setLocalTargetDate(specData.targetDate);
    setLocalComposition(specData.materialComposition.text);
    setLocalOuter(specData.materialComposition.outer);
    setLocalInner(specData.materialComposition.inner);
  }, [specData]);

  const handleSaveSpecs = () => {
    setSpecData({
      ...specData,
      sku: localSku,
      itemDescription: localTitle,
      dimensions: { length: Number(localLength), width: Number(localWidth), height: Number(localHeight) },
      forecastQuantity: Number(localQuantity),
      targetDate: localTargetDate,
      materialComposition: { text: localComposition, outer: localOuter, inner: localInner },
    });
    setIsEditing(false);
  };

  const runAiExtraction = () => {
    setIsExtracting(true);
    setExtractionProgress(5);
    setExtractionStep("CRM Event Trigger: Fetching email from Outlook queue...");
    setTimeout(() => { setExtractionProgress(25); setExtractionStep("📥 Downloading email attachment: 'Macter_RFQ_Top_10_Specs.xlsx'..."); }, 400);
    setTimeout(() => { setExtractionProgress(50); setExtractionStep("🔍 scanning spreadsheet rows & cell values via LLM vision parser..."); }, 900);
    setTimeout(() => { setExtractionProgress(75); setExtractionStep("🧠 Mapping columns: 'Requirement till June 2025' ➔ 'Quantity'..."); }, 1400);
    setTimeout(() => { setExtractionProgress(95); setExtractionStep("📊 Mapping size ranges to exact nominal specs & structuring ledger..."); }, 1800);
    setTimeout(() => { setIsExtracting(false); setIsExtracted(true); setSpecData(top10Cartons[0]); }, 2200);
  };

  const handleSelectCarton = (carton: SpecData) => { setSpecData(carton); };

  return (
    <div className="flex-1 flex flex-col xl:flex-row min-h-[43.75rem] bg-surface-brand-container-low rounded-lg border border-outline-brand-variant animate-fadeIn">
      <div className="w-full xl:w-1/2 border-r border-outline-brand-variant bg-surface-brand-container-low p-[3%] overflow-y-auto flex flex-col gap-4 max-h-[85vh]">
        <div className="flex items-center justify-between shrink-0">
          <h3 className="text-md font-bold text-primary-brand flex items-center gap-1.5">
            <span className="material-symbols-outlined text-outline-brand text-lg">mail</span>
            Connected Inbox Reader
          </h3>
          <span className="px-2.5 py-1 bg-white border border-outline-brand-variant rounded font-mono text-[0.625rem] text-on-surface-brand-variant font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Live Thread
          </span>
        </div>

        <div className="bg-white border border-outline-brand-variant rounded-lg p-[4%] shadow-sm space-y-4 text-xs">
          <div className="border-b border-outline-brand-variant/50 pb-4 space-y-2">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h4 className="text-sm font-bold text-primary-brand">RE: Quotation Required</h4>
                <p className="text-[0.625rem] text-outline-brand font-medium">Subject Ledger Reference: RFQ-2025-02</p>
              </div>
              <span className="px-2 py-0.5 bg-surface-brand border border-outline-brand-variant text-[0.625rem] font-mono text-on-surface-brand-variant rounded shrink-0">12 March 2025</span>
            </div>
            <div className="text-[0.6875rem] text-on-surface-brand-variant space-y-1 bg-surface-brand/50 p-2.5 rounded border border-outline-brand-variant/40">
              <div><span className="font-bold text-primary-brand">From:</span> Faisal Ameer Khan &lt;<span className="font-mono text-secondary-brand font-bold">planning@superpackages.pk</span>&gt;</div>
              <div><span className="font-bold text-primary-brand">To:</span> &apos;Farrukh Imam&apos; &lt;<span className="font-mono">farrukh.imam@macter.com</span>&gt;</div>
              <div className="truncate"><span className="font-bold text-primary-brand">Cc:</span> &apos;Nadeem Siddiqui&apos; &lt;nadeem.siddiqui@macter.com&gt;, mohammadahmed545@gmail.com, &apos;M.Azam Farooque Shaikh&apos; &lt;Azam.Farooque@macter.com&gt;, &apos;Accounts&apos; &lt;accounts@superpackages.pk&gt;</div>
            </div>
          </div>

          <div className="space-y-3 leading-relaxed text-[#191c1d] text-xs">
            <p className="font-bold text-primary-brand">Dear Mr. Farrukh,</p>
            <p>I have attached the file having the best workable rates for the sizes corresponding to the physical samples we have received. Below is the parsed list of your requested top 10 master cartons.</p>
            <p>Regards,<br /><strong className="text-primary-brand">Faisal Ameer Khan</strong><br /><span className="text-on-surface-brand-variant font-medium">Asst. Manager Planning & Marketing</span></p>
          </div>

          <div className="border border-emerald-600/30 rounded-lg overflow-hidden shadow-xs bg-emerald-50/20">
            <div className="bg-emerald-800 text-white px-3 py-2 flex items-center justify-between text-[0.6875rem] font-bold">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">table_view</span>
                <span>Attachment: RFQ_Top_10_Master_Cartons.xlsx (Spreadsheet Preview)</span>
              </div>
              <span className="bg-emerald-700 px-1.5 py-0.5 rounded text-[0.5625rem] uppercase tracking-wider font-mono">Excel Sheet</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[0.625rem] font-sans min-w-[40rem]">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 font-bold border-b border-gray-300">
                    <th className="py-1.5 px-2 border-r border-gray-300">Material</th>
                    <th className="py-1.5 px-2 border-r border-gray-300">Material Description</th>
                    <th className="py-1.5 px-2 border-r border-gray-300 text-right">Requirement</th>
                    <th className="py-1.5 px-2 bg-yellow-200 border-r border-gray-300 text-yellow-900 font-bold text-center">Per Unit Price</th>
                    <th className="py-1.5 px-2 border-r border-gray-300">Material Composition</th>
                    <th className="py-1.5 px-2 border-r border-gray-300">Length</th>
                    <th className="py-1.5 px-2 border-r border-gray-300">Width</th>
                    <th className="py-1.5 px-2">Height</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-600 bg-white">
                  {[
                    { sku: "20000559", desc: "Master Carton # 1 (5Ply)", qty: "1,881", comp: "Outer side Dubai craft and inner side sp", l: "262.00 - 268.00 mm", w: "262.60 - 268.00 mm", h: "257.00 - 263.00 mm" },
                    { sku: "20000563", desc: "Master Carton # 13 (5Ply)", qty: "5,608", comp: "Outer side Dubai craft & inner side flu", l: "377.00 - 383.00 mm", w: "322.00 - 328.00 mm", h: "267.00 - 273.00 mm" },
                    { sku: "20000569", desc: "Master Carton # 26 (3Ply)", qty: "933", comp: "Both sides local liner.", l: "243.00 - 249.00 mm", w: "180.00 - 186.00 mm", h: "221.00 - 227.00 mm" },
                    { sku: "20000584", desc: "Master Carton # 49 (3Ply)", qty: "1,083", comp: "Both sides' pure craft.", l: "309.00 - 315.00 mm", w: "190.00 - 196.00 mm", h: "109.00 - 115.00 mm" },
                    { sku: "20000586", desc: "Master Carton # 51 (3Ply)", qty: "1,125", comp: "Outer side box board & inner side pure c", l: "157.00 - 163.00 mm", w: "107.00 - 113.00 mm", h: "107.00 - 113.00 mm" },
                    { sku: "20000898", desc: "Master Carton # 17 (5Ply)", qty: "1,422", comp: "Both side pure craft.", l: "292.00 - 298.00 mm", w: "202.00 - 208.00 mm", h: "102.00 - 108.00 mm" },
                    { sku: "20001128", desc: "Master Carton # 75 (5Ply)", qty: "11,262", comp: "Both sides' pure craft.", l: "327.00 - 333.00 mm", w: "242.00 - 248.00 mm", h: "237.00 - 243.00 mm" },
                    { sku: "20003135", desc: "Master Carton # 100 (5ply)", qty: "7,403", comp: "Both sides' pure craft.", l: "400.00 - 410.00 mm", w: "340.00 - 346.00 mm", h: "223.00 - 227.00 mm" },
                    { sku: "20003927", desc: "Master Carton # 105 (3Ply)", qty: "1,554", comp: "Both side pure craft.", l: "267.00 - 273.00 mm", w: "217.00 - 223.00 mm", h: "78.00 - 82.00 mm" },
                    { sku: "20005150", desc: "Master Carton # 129 (5Ply)", qty: "7,288", comp: "Outer side Dubai craft and inner side sp", l: "262.00 - 268.00 mm", w: "262.00 - 268.00 mm", h: "133.00 - 137.00 mm" },
                  ].map((row, i) => (
                    <tr key={row.sku} className={i % 2 === 1 ? "bg-gray-50/50" : ""}>
                      <td className="py-1.5 px-2 border-r border-gray-300 font-mono">{row.sku}</td>
                      <td className="py-1.5 px-2 border-r border-gray-300 font-bold text-gray-800">{row.desc}</td>
                      <td className="py-1.5 px-2 border-r border-gray-300 text-right">{row.qty}</td>
                      <td className="py-1.5 px-2 bg-yellow-100/60 border-r border-gray-300 font-bold text-center text-yellow-800 italic">PENDING Q</td>
                      <td className="py-1.5 px-2 border-r border-gray-300">{row.comp}</td>
                      <td className="py-1.5 px-2 border-r border-gray-300 font-mono">{row.l}</td>
                      <td className="py-1.5 px-2 border-r border-gray-300 font-mono">{row.w}</td>
                      <td className="py-1.5 px-2 font-mono">{row.h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-emerald-50 text-emerald-800 p-2 text-[0.625rem] font-semibold text-center border-t border-emerald-600/20">
              Excel Sheet parsing interface active. Click extract to populate high-fidelity specifications ledger.
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={runAiExtraction}
              disabled={isExtracting}
              className={`w-full py-3 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${
                isExtracting ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700 text-white animate-pulse"
              }`}
            >
              <span className="material-symbols-outlined text-[1.125rem]">magic_button</span>
              {isExtracting ? "AI Extraction Pipeline Running..." : "Extract Specifications from Sheet"}
            </button>
            <p className="text-[0.625rem] text-center text-outline-brand font-medium">Triggers the AI agent to extract dimensions, quantities, and composite layering details.</p>
          </div>

          <div className="border-t border-outline-brand-variant/50 pt-4 mt-2 space-y-2">
            <div className="flex items-center gap-1 text-[0.625rem] text-outline-brand font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">history</span>
              Thread History
            </div>
            <div className="opacity-70 bg-surface-brand p-2.5 rounded space-y-1.5 border border-outline-brand-variant/50 text-[0.625rem]">
              <div className="font-bold text-[#191c1d]">From: Farrukh Imam [procurement@macter.com]</div>
              <p className="m-0 leading-relaxed font-medium text-gray-600">Dear Business Partner, Please find the below top 10 master carton list with list of specs and forecast quantity, kindly arrange your best price for up-coming ordering.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full xl:w-1/2 bg-white p-[3%] overflow-y-auto flex flex-col justify-between max-h-[85vh]">
        {isExtracting ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-20">
            <div className="relative flex items-center justify-center">
              <div className="w-[5rem] h-[5rem] rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin"></div>
              <span className="material-symbols-outlined absolute text-emerald-600 text-3xl font-bold animate-pulse">memory</span>
            </div>
            <div className="space-y-2 max-w-[80%]">
              <h4 className="text-md font-bold text-primary-brand">Running PackFlow AI Extraction Engine</h4>
              <p className="text-xs text-emerald-700 font-mono font-bold uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded border border-emerald-100">{extractionStep}</p>
            </div>
            <div className="w-full max-w-[60%] bg-gray-100 rounded-full h-2.5 overflow-hidden border border-gray-200">
              <div className="bg-emerald-600 h-full rounded-full transition-all duration-300" style={{ width: `${extractionProgress}%` }}></div>
            </div>
            <span className="text-sm font-bold text-emerald-700">{extractionProgress}% Complete</span>
          </div>
        ) : !isExtracted ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-[5%] space-y-6 animate-fadeIn">
            <div className="w-[4rem] h-[4rem] rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-4xl">analytics</span>
            </div>
            <div className="space-y-2 max-w-[80%]">
              <h3 className="text-base font-bold text-primary-brand">Awaiting AI Extraction</h3>
              <p className="text-xs text-on-surface-brand-variant leading-relaxed">Click the <strong className="text-emerald-700">&quot;Extract Specifications from Sheet&quot;</strong> button in the left panel to scan the attached file.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-5 animate-fadeIn flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-outline-brand-variant/50 pb-3 gap-2 flex-wrap">
                <div>
                  <h3 className="text-base font-bold text-primary-brand flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-emerald-600 font-semibold filled">memory</span>
                    AI Extracted Specification Ledger
                  </h3>
                  <p className="text-xs text-on-surface-brand-variant mt-0.5 font-medium">Review the extracted carton specifications below before proceeding to batch cost calculation:</p>
                </div>
                {isEditing ? (
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => setIsEditing(false)} className="px-2.5 py-1.5 border border-outline-brand-variant rounded text-xs hover:bg-surface-brand transition-all font-semibold">Cancel</button>
                    <button onClick={handleSaveSpecs} className="px-2.5 py-1.5 bg-emerald-600 text-white rounded text-xs hover:bg-emerald-700 transition-all font-semibold">Save</button>
                  </div>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="flex items-center gap-1 px-2.5 py-1.5 border border-outline-brand-variant rounded hover:bg-surface-brand transition-all text-xs font-semibold text-on-surface-brand shrink-0">
                    <span className="material-symbols-outlined text-[0.875rem]">edit</span>Edit Specs
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {top10Cartons.map((item, idx) => {
                  const isSelected = specData.sku === item.sku;
                  return (
                    <button key={item.sku} onClick={() => handleSelectCarton(item)}
                      className={`py-2.5 px-1.5 rounded-lg border text-center transition-all flex flex-col justify-between h-[4rem] ${
                        isSelected ? "bg-emerald-600 text-white border-emerald-600 shadow-sm scale-102" : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                      }`}
                    >
                      <span className="text-[0.625rem] font-bold block truncate w-full">MC #{idx + 1}</span>
                      <span className="text-[0.5rem] font-mono block tracking-tight truncate w-full opacity-90">{item.sku}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                {isEditing ? (
                  <div className="space-y-4 p-[3%] rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-[0.625rem] font-bold text-primary-brand border-b border-slate-200 pb-1.5 uppercase tracking-wider">Specification Override Editor</h4>
                    <div>
                      <label className="block text-[0.5625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Item Description</label>
                      <input type="text" value={localTitle} onChange={(e) => setLocalTitle(e.target.value)} className="w-full px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[0.5625rem] font-bold text-on-surface-brand-variant uppercase mb-1">SKU Code</label>
                        <input type="text" value={localSku} onChange={(e) => setLocalSku(e.target.value)} className="w-full px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                      </div>
                      <div>
                        <label className="block text-[0.5625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Forecast Quantity</label>
                        <input type="number" value={localQuantity} onChange={(e) => setLocalQuantity(Number(e.target.value))} className="w-full px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[0.5625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Dimensions (Length x Width x Height in mm)</label>
                      <div className="grid grid-cols-3 gap-2">
                        <input type="number" placeholder="Length" value={localLength} onChange={(e) => setLocalLength(Number(e.target.value))} className="px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                        <input type="number" placeholder="Width" value={localWidth} onChange={(e) => setLocalWidth(Number(e.target.value))} className="px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                        <input type="number" placeholder="Height" value={localHeight} onChange={(e) => setLocalHeight(Number(e.target.value))} className="px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[0.5625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Raw Material Specs Text</label>
                      <input type="text" value={localComposition} onChange={(e) => setLocalComposition(e.target.value)} className="w-full px-2.5 py-1.5 border border-outline-brand-variant rounded bg-white text-xs text-primary-brand focus:outline-none focus:border-emerald-600" />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="col-span-1 sm:col-span-2 bg-[#041627] text-white border border-[#041627] rounded-xl p-[4%] relative overflow-hidden group border-l-4 border-l-emerald-500 shadow-xs">
                      <div className="text-[0.625rem] font-bold text-[#8192a7] uppercase tracking-wider mb-1">Active Carton loaded for calculations:</div>
                      <div className="text-lg font-bold text-white tracking-tight">{specData.itemDescription}</div>
                      <div className="mt-3 flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-1 bg-emerald-600 text-white rounded text-[0.625rem] font-bold tracking-wider uppercase font-mono">SKU: {specData.sku}</span>
                        <span className="px-2.5 py-1 bg-white/10 text-[#b7c8de] rounded text-[0.625rem] font-bold tracking-wider uppercase font-medium">{specData.plyCount} Ply Structure</span>
                        <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded text-[0.625rem] font-bold font-mono sm:ml-auto">Confidence: 99.4%</span>
                      </div>
                    </div>
                    <div className="col-span-1 bg-slate-50 border border-slate-200 rounded-xl p-[5%] shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider mb-3">
                        <span className="material-symbols-outlined text-[0.9375rem] text-[#00a8cc]">straighten</span>Dimensions (Nominal)
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-gray-200/60 pb-1"><span className="text-gray-500 font-medium">Length</span><span className="font-bold text-primary-brand font-mono">{specData.dimensions.length} mm</span></div>
                        <div className="flex justify-between border-b border-gray-200/60 pb-1"><span className="text-gray-500 font-medium">Width</span><span className="font-bold text-primary-brand font-mono">{specData.dimensions.width} mm</span></div>
                        <div className="flex justify-between pb-1"><span className="text-gray-500 font-medium">Height</span><span className="font-bold text-primary-brand font-mono">{specData.dimensions.height} mm</span></div>
                      </div>
                    </div>
                    <div className="col-span-1 bg-slate-50 border border-slate-200 rounded-xl p-[5%] shadow-2xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider mb-2">
                          <span className="material-symbols-outlined text-[0.9375rem] text-emerald-600">shopping_cart</span>Forecast Target
                        </div>
                        <div className="text-xl font-bold text-primary-brand tracking-tight">{specData.forecastQuantity.toLocaleString()} <span className="text-xs font-normal text-gray-500">Units</span></div>
                      </div>
                      <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between items-center">
                        <span className="text-[0.5625rem] font-bold text-gray-400 uppercase tracking-wider">Liters / Vol</span>
                        <span className="text-xs font-bold text-[#00a8cc] font-mono">{Math.round((specData.dimensions.length * specData.dimensions.width * specData.dimensions.height) / 1000000)} dm³</span>
                      </div>
                    </div>
                    <div className="col-span-1 sm:col-span-2 bg-slate-50 border border-slate-200 rounded-xl p-[4%] shadow-2xs space-y-2.5">
                      <div className="flex items-center gap-1.5 text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[0.9375rem] text-amber-600">layers</span>Material Board & Liner Composition
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs italic font-semibold text-primary-brand leading-relaxed">&quot;{specData.materialComposition.text}&quot;</div>
                      <div className="flex gap-2 text-[0.5625rem] font-bold uppercase flex-wrap">
                        <span className="px-2.5 py-1 bg-gray-100 rounded text-gray-600">Outer: <strong className="text-primary-brand">{specData.materialComposition.outer}</strong></span>
                        <span className="px-2.5 py-1 bg-gray-100 rounded text-gray-600">Inner: <strong className="text-primary-brand">{specData.materialComposition.inner}</strong></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row justify-between items-center gap-3 bg-white">
              <div className="text-[0.625rem] font-mono text-outline-brand font-bold uppercase tracking-wider text-slate-400">Extracted via PackFlow AI parser</div>
              <button onClick={() => setView("calculation")} className="px-6 py-3 bg-[#041627] text-white rounded-md text-xs font-bold hover:bg-emerald-600 transition-colors flex items-center gap-1.5 shadow-md active:scale-98">
                Proceed to Cost Calculation<span className="material-symbols-outlined text-[1rem] font-bold">arrow_forward</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
