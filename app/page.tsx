"use client";
import { useState, FormEvent } from "react";
import { AppView, Inquiry, SpecData, CostCategory } from "../lib/types";
import { initialInquiries, defaultSpecData, getSpecDataForInquiry, defaultCostCategories } from "../lib/data";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import DashboardView from "../components/DashboardView";
import ExtractionView from "../components/ExtractionView";
import CalculationView from "../components/CalculationView";
import ApprovalView from "../components/ApprovalView";
import InventoryView from "../components/InventoryView";

export default function Home() {
  const [view, setView] = useState<AppView>("dashboard");
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry>(initialInquiries[3]);
  const [specData, setSpecData] = useState<SpecData>(defaultSpecData);
  const [costCategories, setCostCategories] = useState<CostCategory[]>(defaultCostCategories);
  const [sellingPrice, setSellingPrice] = useState<number>(145.50);
  const [margin, setMargin] = useState<number>(25);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newQuotationOpen, setNewQuotationOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [formCustomer, setFormCustomer] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formUrgency, setFormUrgency] = useState<"Normal" | "High">("Normal");
  const [formStatus, setFormStatus] = useState<Inquiry["status"]>("Processing");

  const handleSelectInquiry = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setSpecData(getSpecDataForInquiry(inquiry));
  };

  const handleAddNewQuotation = (e: FormEvent) => {
    e.preventDefault();
    if (!formCustomer || !formSubject) {
      alert("Please fill in both the Customer name and Subject fields.");
      return;
    }
    const newId = inquiries.length + 1;
    const newRef = `INQ-2025-02-${129 + newId}`;
    const newInq: Inquiry = {
      id: newId, refId: newRef, customer: formCustomer,
      receivedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      subject: formSubject, status: formStatus, urgency: formUrgency,
    };
    setInquiries([newInq, ...inquiries]);
    setNewQuotationOpen(false);
    setFormCustomer(""); setFormSubject(""); setFormUrgency("Normal"); setFormStatus("Processing");
    alert(`New Inquiry ${newRef} registered successfully inside the database ledger.`);
    handleSelectInquiry(newInq);
    setView("extraction");
  };

  const handleApproveSuccess = () => {
    const updated = inquiries.map((i) => i.id === selectedInquiry.id ? { ...i, status: "Approved" as const } : i);
    setInquiries(updated);
    setSuccessOpen(true);
  };

  const handleCloseSuccess = () => { setSuccessOpen(false); setView("dashboard"); };

  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] min-h-screen flex font-sans select-none antialiased">
      <Sidebar currentView={view} setView={setView} onNewQuotation={() => setNewQuotationOpen(true)} />

      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 md:hidden animate-fadeIn" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-[75%] max-w-[16.25rem] h-full bg-[#041627] text-white p-6 flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[1.5rem] filled text-secondary-brand-container">view_in_ar</span>
                  <div>
                    <h1 className="text-sm font-bold tracking-tight text-white leading-none m-0">Precision Ops</h1>
                    <p className="text-[0.625rem] text-[#8192a7] m-0 mt-0.5 uppercase font-bold tracking-widest">Packaging Logistics</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white"><span className="material-symbols-outlined text-xl">close</span></button>
              </div>
              <div className="flex flex-col gap-2">
                {([
                  { v: "dashboard" as const, icon: "mail", label: "Inquiries List" },
                  { v: "extraction" as const, icon: "memory", label: "AI Specification Extraction" },
                  { v: "calculation" as const, icon: "account_tree", label: "Cost Calculation Engine" },
                  { v: "inventory" as const, icon: "payments", label: "Pricing Ledger" },
                  { v: "approval" as const, icon: "description", label: "Approval PDF Drafts" },
                ]).map((item) => (
                  <button key={item.v} onClick={() => { setView(item.v); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-left text-xs font-semibold ${view === item.v ? "bg-secondary-brand text-white" : "text-[#8192a7] hover:bg-white/5 hover:text-white"}`}>
                    <span className="material-symbols-outlined text-[1.125rem]">{item.icon}</span>{item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3 pt-6 border-t border-white/10">
              <button onClick={() => { setNewQuotationOpen(true); setMobileMenuOpen(false); }} className="w-full py-2.5 bg-secondary-brand hover:bg-secondary-brand-container text-white text-xs font-bold rounded-md flex items-center justify-center gap-2 transition-all">
                <span className="material-symbols-outlined text-[1rem]">add</span>New Quotation
              </button>
              <div className="text-center text-[0.625rem] text-white/40">&copy; 2026 PackFlow AI Logistics</div>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col md:ml-[16.25rem] min-h-screen">
        <TopBar currentView={view} setView={setView} searchQuery={searchQuery} setSearchQuery={setSearchQuery} inquiries={inquiries} onToggleMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="p-4 md:p-[2%] lg:p-[2.5%] flex-1 overflow-y-auto w-full flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[0.625rem] font-bold text-on-surface-brand-variant uppercase tracking-wider bg-white/70 backdrop-blur-xs py-2 px-4 rounded-md border border-outline-brand-variant/40 shadow-2xs self-start">
            <span className="text-secondary-brand">System Workspace</span>
            <span className="material-symbols-outlined text-[0.75rem]">chevron_right</span>
            <span>Packaging Logistics</span>
            <span className="material-symbols-outlined text-[0.75rem]">chevron_right</span>
            <span className="text-primary-brand font-extrabold">{view} view</span>
          </div>
          <div className="flex-1">
            {view === "dashboard" && <DashboardView inquiries={inquiries} setView={setView} setSelectedInquiry={handleSelectInquiry} searchQuery={searchQuery} />}
            {view === "extraction" && <ExtractionView selectedInquiry={selectedInquiry} specData={specData} setSpecData={setSpecData} setView={setView} />}
            {view === "calculation" && <CalculationView specData={specData} setView={setView} sellingPrice={sellingPrice} setSellingPrice={setSellingPrice} costCategories={costCategories} setCostCategories={setCostCategories} />}
            {view === "inventory" && <InventoryView costCategories={costCategories} setCostCategories={setCostCategories} setView={setView} />}
            {view === "approval" && <ApprovalView selectedInquiry={selectedInquiry} specData={specData} sellingPrice={sellingPrice} setView={setView} onApproveSuccess={handleApproveSuccess} />}
          </div>
        </main>
        <footer className="bg-surface-brand-container-low flex flex-col sm:flex-row justify-between items-center px-[3%] py-4 mt-auto border-t border-outline-brand-variant/40 text-center sm:text-left gap-3 shrink-0">
          <div className="text-[0.6875rem] font-mono font-medium text-on-surface-brand-variant">&copy; 2026 PackFlow AI Logistics. Built for high-volume automated manufacturing. All rights reserved.</div>
          <div className="flex items-center gap-6 text-xs text-on-surface-brand-variant font-medium">
            <button onClick={() => alert("Loading Privacy Protocol documentation...")} className="hover:text-primary-brand underline transition-colors">Privacy Policy</button>
            <button onClick={() => alert("Loading Terms and Industrial Services agreements...")} className="hover:text-primary-brand underline transition-colors">Terms of Service</button>
            <button onClick={() => alert("Retrieving REST API specs...")} className="hover:text-primary-brand underline transition-colors">API Docs</button>
          </div>
        </footer>
      </div>

      {newQuotationOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-outline-brand rounded-lg shadow-xl w-full max-w-[90%] md:max-w-[32rem] overflow-hidden animate-slideUp">
            <div className="px-6 py-4 bg-primary-brand text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[1.25rem] filled text-secondary-brand-container">library_add</span>
                <h3 className="text-sm font-bold tracking-tight uppercase m-0">Create New Quotation Inquiry</h3>
              </div>
              <button onClick={() => setNewQuotationOpen(false)} className="text-white/80 hover:text-white"><span className="material-symbols-outlined text-lg">close</span></button>
            </div>
            <form onSubmit={handleAddNewQuotation} className="p-6 space-y-4">
              <p className="text-xs text-on-surface-brand-variant">Manually register a new email inquiry request or specimen sheet to kickstart the AI specification extraction pipeline.</p>
              <div>
                <label className="block text-[0.625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Customer / Enterprise Client *</label>
                <input type="text" required value={formCustomer} onChange={(e) => setFormCustomer(e.target.value)} className="w-full px-3 py-2 border border-outline-brand-variant rounded text-xs text-primary-brand focus:outline-none focus:border-secondary-brand" placeholder="e.g., Macter International Ltd. or Global Pharma Inc." />
              </div>
              <div>
                <label className="block text-[0.625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Email Subject / RFQ Header *</label>
                <input type="text" required value={formSubject} onChange={(e) => setFormSubject(e.target.value)} className="w-full px-3 py-2 border border-outline-brand-variant rounded text-xs text-primary-brand focus:outline-none focus:border-secondary-brand" placeholder="e.g., Spec Requirements for 5-Ply Corrugated Boxes" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[0.625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Urgency Rating</label>
                  <select value={formUrgency} onChange={(e) => setFormUrgency(e.target.value as "Normal" | "High")} className="w-full px-3 py-2 border border-outline-brand-variant rounded text-xs text-primary-brand focus:outline-none focus:border-secondary-brand cursor-pointer">
                    <option value="Normal">Normal Queue</option>
                    <option value="High">Urgent (Red Alert Flag)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[0.625rem] font-bold text-on-surface-brand-variant uppercase mb-1">Initial Workflow Status</label>
                  <select value={formStatus} onChange={(e) => setFormStatus(e.target.value as Inquiry["status"])} className="w-full px-3 py-2 border border-outline-brand-variant rounded text-xs text-primary-brand focus:outline-none focus:border-secondary-brand cursor-pointer">
                    <option value="Processing">Processing</option>
                    <option value="Extraction Complete">Extraction Complete</option>
                    <option value="Calculating Cost">Calculating Cost</option>
                    <option value="Pending Approval">Pending Approval</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 border-t border-outline-brand-variant/50 flex flex-col sm:flex-row justify-end gap-3">
                <button type="button" onClick={() => setNewQuotationOpen(false)} className="px-4 py-2 border border-outline-brand rounded text-xs font-bold text-on-surface-brand hover:bg-surface-brand">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary-brand hover:bg-secondary-brand text-white rounded text-xs font-bold transition-colors">Create & Parse Specifications</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {successOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-outline-brand rounded-lg shadow-2xl w-full max-w-[90%] md:max-w-[28rem] overflow-hidden animate-slideUp text-center p-6 space-y-4">
            <div className="w-[4rem] h-[4rem] bg-[#e6f4ea] text-on-tertiary-brand-container rounded-full flex items-center justify-center mx-auto border border-[#003115]/20 animate-pulse">
              <span className="material-symbols-outlined text-4xl font-bold">mark_email_read</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-primary-brand">Quotation Dispatched Successfully</h3>
              <p className="text-xs text-on-surface-brand-variant font-semibold">Reference Code: QTN-2026-07-{selectedInquiry?.id || "129"}</p>
            </div>
            <div className="bg-surface-brand p-3.5 rounded-lg border border-outline-brand-variant text-left text-xs space-y-2">
              <div className="flex justify-between"><span className="text-on-surface-brand-variant font-medium">Enterprise Client:</span><span className="font-bold text-primary-brand">{selectedInquiry?.customer}</span></div>
              <div className="flex justify-between"><span className="text-on-surface-brand-variant font-medium">Final Selling Price:</span><span className="font-bold text-secondary-brand font-mono">₨ {sellingPrice.toFixed(2)} / Unit</span></div>
              <div className="flex justify-between"><span className="text-on-surface-brand-variant font-medium">Total Contract Quantity:</span><span className="font-bold text-primary-brand">{specData.forecastQuantity.toLocaleString()} Units</span></div>
              <div className="flex justify-between border-t border-outline-brand-variant/40 pt-2 font-bold text-primary-brand">
                <span>Contract Value:</span>
                <span className="font-mono text-secondary-brand">₨ {(sellingPrice * specData.forecastQuantity).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-brand-variant leading-relaxed">An encrypted vector PDF has been generated and dispatched securely via connected Outlook/Office 365 services to <strong className="text-primary-brand font-semibold">farrukh.imam@macter.com</strong>.</p>
            <button onClick={handleCloseSuccess} className="w-full bg-primary-brand hover:bg-secondary-brand text-white py-2.5 rounded font-bold text-xs transition-colors">Return to Inquiries Dashboard</button>
          </div>
        </div>
      )}
    </div>
  );
}
