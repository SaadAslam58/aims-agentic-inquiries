"use client";
import { useState } from "react";
import { SpecData, AppView, Inquiry, QuotationItem } from "../lib/types";
import { defaultQuotationItems } from "../lib/data";

interface ApprovalViewProps {
  selectedInquiry: Inquiry;
  specData: SpecData;
  sellingPrice: number;
  setView: (view: AppView) => void;
  onApproveSuccess: () => void;
}

export default function ApprovalView({
  selectedInquiry,
  specData,
  sellingPrice,
  setView,
  onApproveSuccess,
}: ApprovalViewProps) {
  const [internalNote, setInternalNote] = useState("");
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isSending, setIsSending] = useState(false);

  const firstItemTotal = specData.forecastQuantity * sellingPrice;
  const items: QuotationItem[] = [
    {
      id: "1", sku: specData.sku, title: specData.itemDescription,
      description: specData.materialComposition.text,
      specs: `L: ${specData.dimensions.length}mm x W: ${specData.dimensions.width}mm x H: ${specData.dimensions.height}mm`,
      qty: specData.forecastQuantity, unitPrice: sellingPrice, totalPrice: firstItemTotal,
    },
    ...defaultQuotationItems.slice(1),
  ];

  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const tax = subtotal * 0.18;
  const grandTotal = subtotal + tax;

  const handleApproveAndSend = () => {
    setIsSending(true);
    setTimeout(() => { setIsSending(false); onApproveSuccess(); }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-8.75rem)] min-h-[31.25rem] overflow-hidden bg-surface-brand-container-low rounded-lg border border-outline-brand-variant animate-fadeIn">
      <div className="flex-1 overflow-y-auto p-4 md:p-[2%] bg-surface-brand-container-low flex flex-col items-center custom-scrollbar">
        <div className="bg-white w-full max-w-[95%] xl:max-w-[56rem] shadow-md border border-outline-brand-variant/60 rounded-sm flex flex-col my-2">
          <div className="flex justify-between items-center p-2.5 border-b border-outline-brand-variant bg-surface-brand rounded-t-sm shrink-0">
            <div className="flex items-center gap-2 text-on-surface-brand-variant">
              <span className="material-symbols-outlined text-sm">description</span>
              <span className="font-mono text-xs font-semibold">QTN-2026-07-{selectedInquiry?.id || "129"}.pdf</span>
            </div>
            <div className="flex gap-2 items-center">
              <button onClick={() => setZoomLevel((z) => Math.max(50, z - 10))} className="p-1 hover:bg-surface-brand-container rounded text-on-surface-brand-variant" title="Zoom Out">
                <span className="material-symbols-outlined text-sm">zoom_out</span>
              </button>
              <span className="font-mono text-xs font-semibold px-2">{zoomLevel}%</span>
              <button onClick={() => setZoomLevel((z) => Math.min(150, z + 10))} className="p-1 hover:bg-surface-brand-container rounded text-on-surface-brand-variant" title="Zoom In">
                <span className="material-symbols-outlined text-sm">zoom_in</span>
              </button>
              <div className="w-px h-4 bg-outline-brand-variant mx-1 self-center"></div>
              <button onClick={() => alert("Simulating document generation. Downloading print-ready high fidelity vectors...")} className="p-1 hover:bg-surface-brand-container rounded text-on-surface-brand-variant" title="Download Quotation PDF">
                <span className="material-symbols-outlined text-sm">download</span>
              </button>
            </div>
          </div>

          <div className="p-[4%] md:p-[5%] bg-white text-on-surface-brand origin-top transition-transform duration-200" style={{ transform: `scale(${zoomLevel / 100})` }}>
            <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-primary-brand pb-4 mb-6 gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-primary-brand">QUOTATION</h1>
                <p className="font-mono text-xs text-on-surface-brand-variant mt-1">REF: QTN-2026-07-{selectedInquiry?.id || "129"}</p>
                <p className="font-mono text-xs text-on-surface-brand-variant">DATE: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-2 mb-1.5">
                  <div className="w-[2rem] h-[2rem] bg-primary-brand rounded flex items-center justify-center text-white font-bold">
                    <span className="material-symbols-outlined filled text-white text-[1.125rem]">package_2</span>
                  </div>
                  <h2 className="text-md font-bold text-primary-brand leading-none">PackFlow AI</h2>
                </div>
                <p className="text-[0.625rem] text-on-surface-brand-variant leading-tight">123 Logistics Way, Industrial Sector</p>
                <p className="text-[0.625rem] text-on-surface-brand-variant leading-tight">Karachi, Sindh, Pakistan</p>
                <p className="text-[0.625rem] text-on-surface-brand-variant leading-tight font-medium">sales@packflow.ai | +92 21 3456789</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between mb-8 text-xs gap-4">
              <div>
                <h3 className="text-[0.625rem] font-bold text-primary-brand tracking-wider uppercase mb-1.5">PREPARED FOR:</h3>
                <p className="text-sm font-bold text-on-surface-brand">{selectedInquiry?.customer || "Farrukh Imam"}</p>
                <p className="text-xs text-on-surface-brand-variant">Associate Manager | Procurement</p>
                <p className="text-xs text-on-surface-brand-variant">Macter International Ltd.</p>
                <p className="text-xs text-on-surface-brand-variant font-mono mt-1">farrukh.imam@macter.com</p>
              </div>
              <div className="sm:text-right">
                <h3 className="text-[0.625rem] font-bold text-primary-brand tracking-wider uppercase mb-1.5">VALIDITY PERIOD:</h3>
                <p className="text-xs font-semibold text-on-surface-brand">30 Days from issue date</p>
                <p className="text-xs text-on-surface-brand-variant mt-2"><span className="font-bold">Currency:</span> PKR (Rs.)</p>
              </div>
            </div>

            <div className="mb-8 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-surface-brand text-on-surface-brand-variant border-b border-outline-brand">
                    <th className="py-2 px-3 text-[0.625rem] font-bold uppercase tracking-wider">Item SKU</th>
                    <th className="py-2 px-3 text-[0.625rem] font-bold uppercase tracking-wider">Description & Specs</th>
                    <th className="py-2 px-3 text-[0.625rem] font-bold uppercase tracking-wider text-right">Est. Qty</th>
                    <th className="py-2 px-3 text-[0.625rem] font-bold uppercase tracking-wider text-right">Unit Price</th>
                    <th className="py-2 px-3 text-[0.625rem] font-bold uppercase tracking-wider text-right">Total (PKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-brand-variant/40">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-brand/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-[0.6875rem] text-on-surface-brand-variant">{item.sku}</td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-primary-brand text-xs">{item.title}</div>
                        <div className="text-[0.625rem] text-on-surface-brand-variant mt-0.5">{item.description}</div>
                        <div className="text-[0.5625rem] font-mono text-outline-brand mt-0.5">{item.specs}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-medium text-xs">{item.qty.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right font-mono text-xs">₨ {item.unitPrice.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-primary-brand text-xs">₨ {item.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end mb-8 text-xs">
              <div className="w-full sm:w-[45%] lg:w-[35%]">
                <div className="flex justify-between py-2 border-b border-outline-brand-variant/60">
                  <span className="font-semibold text-on-surface-brand-variant">Subtotal:</span>
                  <span className="font-bold text-on-surface-brand font-mono">₨ {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-brand-variant/60">
                  <span className="font-semibold text-on-surface-brand-variant">Tax (GST 18%):</span>
                  <span className="font-bold text-on-surface-brand font-mono">₨ {tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-2.5 border-b-2 border-primary-brand text-primary-brand">
                  <span className="font-bold text-sm">Total Amount:</span>
                  <span className="font-extrabold text-sm font-mono">₨ {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6 pt-4 border-t border-outline-brand-variant">
              <div>
                <h4 className="text-[0.625rem] font-bold text-primary-brand uppercase tracking-wider mb-2">Terms & Conditions</h4>
                <ul className="list-disc list-inside text-[0.625rem] text-on-surface-brand-variant space-y-1">
                  <li>Delivery within 14-21 working days post official purchase order.</li>
                  <li>Payment terms: Net 30 days from invoice date.</li>
                  <li>Prices are locked against raw material fluctuations up to 5%.</li>
                </ul>
              </div>
              <div className="flex flex-col items-end justify-end">
                <div className="border-b border-outline-brand-variant/80 w-[70%] mb-2"></div>
                <p className="text-[0.625rem] text-on-surface-brand-variant m-0">Authorized Representative</p>
                <p className="text-xs font-bold text-primary-brand m-0">Azam Farooq</p>
                <p className="text-[0.5625rem] text-outline-brand uppercase tracking-wider m-0">Deputy Manager Warehouse</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside className="w-full md:w-[30%] md:min-w-[18rem] md:max-w-[22rem] bg-white border-l border-outline-brand-variant flex flex-col shrink-0 z-10 shadow-md">
        <div className="p-4 border-b border-outline-brand-variant">
          <h3 className="text-md font-bold text-primary-brand">Review & Send</h3>
          <p className="text-xs text-on-surface-brand-variant">Final validation check prior to dispatch</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
          <div>
            <h4 className="text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider mb-3">Workflow Status Matrix</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary-brand text-white flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-sm font-bold text-white">check</span></div>
                <div className="text-xs font-semibold text-on-surface-brand">Data Spec Extraction</div>
              </div>
              <div className="w-0.5 h-3 bg-primary-brand ml-2.5 -my-1"></div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary-brand text-white flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-sm font-bold text-white">check</span></div>
                <div className="text-xs font-semibold text-on-surface-brand">TMC Cost Calculation</div>
              </div>
              <div className="w-0.5 h-3 bg-primary-brand ml-2.5 -my-1"></div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border border-primary-brand flex items-center justify-center text-primary-brand shrink-0 bg-[#e8f0fe]"><span className="w-1.5 h-1.5 rounded-full bg-primary-brand animate-pulse"></span></div>
                <div className="text-xs font-bold text-primary-brand">Final Quotation Approval</div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider">Internal Executive Note (Private)</label>
            <textarea value={internalNote} onChange={(e) => setInternalNote(e.target.value)} className="w-full bg-white border border-outline-brand-variant rounded-md p-2.5 text-xs focus:ring-1 focus:ring-primary-brand focus:border-primary-brand outline-none transition-all resize-none h-24 text-primary-brand" placeholder="Add approval justification, special discount details or private logistics notes here..." />
          </div>
          <div className="bg-surface-brand p-3 rounded border border-outline-brand-variant space-y-2">
            <h4 className="text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider">Email Dispatch Configuration</h4>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-on-tertiary-brand-container text-sm filled">mark_email_read</span>
              <span className="text-xs text-primary-brand font-bold">Office 365 Connected</span>
            </div>
            <p className="font-mono text-[0.625rem] text-on-surface-brand-variant truncate">Sender: planning@superpackages.pk</p>
          </div>
        </div>
        <div className="p-4 border-t border-outline-brand-variant bg-surface-brand space-y-2">
          <button onClick={handleApproveAndSend} disabled={isSending} className="w-full bg-primary-brand text-white hover:bg-secondary-brand py-2.5 px-4 rounded font-bold text-xs flex justify-center items-center gap-2 shadow-sm transition-all disabled:opacity-50 active:scale-98">
            <span className="material-symbols-outlined text-[1rem] font-bold">send</span>
            {isSending ? "Dispatching Quotation Email..." : "Approve & Send Email"}
          </button>
          <button onClick={() => { setView("extraction"); alert("Quotation workflow sent back. Please review specification parameters."); }} className="w-full bg-white text-error-brand border border-error-brand hover:bg-error-brand-container/30 hover:text-on-error-container py-2.5 px-4 rounded font-bold text-xs flex justify-center items-center gap-2 transition-colors active:scale-98">
            <span className="material-symbols-outlined text-[1rem] font-bold">undo</span>Send Back for Adjustment
          </button>
        </div>
      </aside>
    </div>
  );
}
