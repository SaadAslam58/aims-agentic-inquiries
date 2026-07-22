"use client";
import { AppView } from "../lib/types";

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  onNewQuotation: () => void;
}

export default function Sidebar({ currentView, setView, onNewQuotation }: SidebarProps) {
  return (
    <nav className="bg-primary-brand text-on-primary-brand-container fixed left-0 top-0 h-full w-[16.25rem] border-r border-outline-brand-variant/20 flex flex-col py-6 z-20 hidden md:flex transition-all">
      {/* Brand Header */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-brand-container flex items-center justify-center text-primary-brand font-bold overflow-hidden transition-transform hover:scale-105">
          <span className="material-symbols-outlined text-[1.5rem] filled text-primary-brand">view_in_ar</span>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-white leading-tight m-0">Precision Ops</h1>
          <p className="text-[0.6875rem] font-bold tracking-wider uppercase text-on-primary-brand-container opacity-70 m-0">Packaging Logistics</p>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-6 mb-8">
        <button
          onClick={onNewQuotation}
          className="w-full bg-secondary-brand text-white font-semibold text-sm py-3 px-4 rounded-md flex items-center justify-center gap-2 hover:bg-secondary-brand-container hover:text-on-secondary-brand-container transition-all shadow-md active:scale-98"
        >
          <span className="material-symbols-outlined text-[1.125rem]">add</span>
          New Quotation
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 flex flex-col gap-1 px-3">
        <p className="px-4 py-2 text-[0.625rem] font-bold uppercase tracking-widest text-on-primary-brand-container opacity-50 mb-1">MAIN MENU</p>

        <button
          onClick={() => setView("dashboard")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
            currentView === "dashboard"
              ? "bg-secondary-brand-container text-on-secondary-brand-container border-l-4 border-secondary-brand font-bold shadow-sm"
              : "text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100"
          }`}
        >
          <span className={`material-symbols-outlined text-[1.25rem] ${currentView === "dashboard" ? "filled" : ""}`}>mail</span>
          <span className="text-sm font-medium">Inquiries</span>
        </button>

        <button
          onClick={() => setView("approval")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
            currentView === "approval"
              ? "bg-secondary-brand-container text-on-secondary-brand-container border-l-4 border-secondary-brand font-bold shadow-sm"
              : "text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100"
          }`}
        >
          <span className={`material-symbols-outlined text-[1.25rem] ${currentView === "approval" ? "filled" : ""}`}>description</span>
          <span className="text-sm font-medium">Quotations</span>
        </button>

        <button
          onClick={() => setView("extraction")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
            currentView === "extraction"
              ? "bg-secondary-brand-container text-on-secondary-brand-container border-l-4 border-secondary-brand font-bold shadow-sm"
              : "text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100"
          }`}
        >
          <span className={`material-symbols-outlined text-[1.25rem] ${currentView === "extraction" ? "filled" : ""}`}>memory</span>
          <span className="text-sm font-medium">AI Extraction</span>
        </button>

        <button
          onClick={() => setView("calculation")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
            currentView === "calculation"
              ? "bg-secondary-brand-container text-on-secondary-brand-container border-l-4 border-secondary-brand font-bold shadow-sm"
              : "text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100"
          }`}
        >
          <span className={`material-symbols-outlined text-[1.25rem] ${currentView === "calculation" ? "filled" : ""}`}>account_tree</span>
          <span className="text-sm font-medium">Workflow Engine</span>
        </button>

        <button
          onClick={() => setView("inventory")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
            currentView === "inventory"
              ? "bg-secondary-brand-container text-on-secondary-brand-container border-l-4 border-secondary-brand font-bold shadow-sm"
              : "text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100"
          }`}
        >
          <span className={`material-symbols-outlined text-[1.25rem] ${currentView === "inventory" ? "filled" : ""}`}>payments</span>
          <span className="text-sm font-medium">Pricing Ledger</span>
        </button>

        <button
          onClick={() => alert("Analytics view is currently under premium license. Check workflow dashboard for direct actions!")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined text-[1.25rem]">analytics</span>
          <span className="text-sm font-medium">Analytics</span>
        </button>

        <button
          onClick={() => alert("Archive is fully integrated with Cloud Run object storage. Filter system data to retrieve archived inquiries.")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined text-[1.25rem]">archive</span>
          <span className="text-sm font-medium">Archive</span>
        </button>
      </div>

      {/* Footer Links */}
      <div className="mt-auto px-2 flex flex-col gap-1 pt-4 border-t border-outline-brand-variant/10">
        <button
          onClick={() => alert("Precision Ops Helpdesk is online. Submitting automated diagnostic payload.")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded text-left text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined text-[1.125rem]">help</span>
          <span className="text-xs font-medium">Support Center</span>
        </button>
        <button
          onClick={() => alert("Opening User Guide v4.2 in a secure background sandboxed browser frame.")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded text-left text-on-primary-brand-container opacity-70 hover:bg-primary-brand-container hover:text-white hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined text-[1.125rem]">menu_book</span>
          <span className="text-xs font-medium">User Guide</span>
        </button>
      </div>
    </nav>
  );
}
