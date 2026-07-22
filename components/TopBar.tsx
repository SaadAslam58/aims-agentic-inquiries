"use client";
import { AppView, Inquiry } from "../lib/types";

interface TopBarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  inquiries: Inquiry[];
  onToggleMobileMenu: () => void;
}

export default function TopBar({
  currentView,
  setView,
  searchQuery,
  setSearchQuery,
  inquiries,
  onToggleMobileMenu,
}: TopBarProps) {
  const todayCount = inquiries.length * 2;
  const pendingCount = inquiries.filter((i) => i.status === "Pending Approval").length;
  const avgMargin = 22;

  return (
    <header className="bg-white border-b border-outline-brand-variant sticky top-0 z-10 px-[2%] py-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between transition-all">
      <div className="flex items-center gap-4 flex-1 w-full lg:max-w-[40%]">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden text-on-surface-brand-variant p-1.5 -ml-1 rounded-md hover:bg-surface-brand-container transition-colors"
          aria-label="Toggle Menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="flex items-center gap-2 mr-2 shrink-0">
          <span className="material-symbols-outlined text-secondary-brand text-2xl filled">package_2</span>
          <span className="text-xl font-bold tracking-tight text-primary-brand">PackFlow AI</span>
        </div>

        <div className="relative flex-1 min-w-0">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-brand text-[1.25rem]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface-brand-container-low border border-outline-brand-variant rounded-md text-sm text-on-surface-brand focus:outline-none focus:border-secondary-brand focus:ring-1 focus:ring-secondary-brand transition-all placeholder-on-surface-brand-variant/50"
            placeholder="Search inquiries, customers, or items..."
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-brand hover:text-on-surface-brand"
            >
              <span className="material-symbols-outlined text-[1rem]">close</span>
            </button>
          )}
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-8 h-full border-r border-outline-brand-variant/40 pr-8">
        <button
          onClick={() => setView("dashboard")}
          className={`py-1 text-sm font-semibold transition-all relative ${
            currentView === "dashboard"
              ? "text-primary-brand"
              : "text-on-surface-brand-variant hover:text-primary-brand"
          }`}
        >
          Dashboard
          {currentView === "dashboard" && (
            <span className="absolute bottom-[-0.875rem] left-0 right-0 h-[0.1875rem] bg-primary-brand rounded-t-full" />
          )}
        </button>

        <button
          onClick={() => setView("extraction")}
          className={`py-1 text-sm font-semibold transition-all relative ${
            currentView === "extraction"
              ? "text-primary-brand"
              : "text-on-surface-brand-variant hover:text-primary-brand"
          }`}
        >
          AI Extraction
          {currentView === "extraction" && (
            <span className="absolute bottom-[-0.875rem] left-0 right-0 h-[0.1875rem] bg-primary-brand rounded-t-full" />
          )}
        </button>

        <button
          onClick={() => setView("calculation")}
          className={`py-1 text-sm font-semibold transition-all relative ${
            currentView === "calculation"
              ? "text-primary-brand"
              : "text-on-surface-brand-variant hover:text-primary-brand"
          }`}
        >
          Cost Matrix
          {currentView === "calculation" && (
            <span className="absolute bottom-[-0.875rem] left-0 right-0 h-[0.1875rem] bg-primary-brand rounded-t-full" />
          )}
        </button>

        <button
          onClick={() => setView("approval")}
          className={`py-1 text-sm font-semibold transition-all relative ${
            currentView === "approval"
              ? "text-primary-brand"
              : "text-on-surface-brand-variant hover:text-primary-brand"
          }`}
        >
          Approvals
          {currentView === "approval" && (
            <span className="absolute bottom-[-0.875rem] left-0 right-0 h-[0.1875rem] bg-primary-brand rounded-t-full" />
          )}
        </button>
      </nav>

      <div className="flex items-center justify-between sm:justify-end gap-6 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
        <div className="flex flex-col min-w-[6.25rem]">
          <span className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase leading-none mb-1">
            TODAY&apos;S INQUIRIES
          </span>
          <span className="text-lg font-bold text-primary-brand leading-none">
            {todayCount}
          </span>
        </div>

        <div className="h-6 w-px bg-outline-brand-variant/40 hidden sm:block"></div>

        <div className="flex flex-col min-w-[6.25rem]">
          <span className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase leading-none mb-1">
            PENDING APPROVAL
          </span>
          <span className="text-lg font-bold text-error-brand leading-none">
            {pendingCount}
          </span>
        </div>

        <div className="h-6 w-px bg-outline-brand-variant/40 hidden sm:block"></div>

        <div className="flex flex-col min-w-[5.625rem]">
          <span className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase leading-none mb-1">
            AVG MARGIN
          </span>
          <span className="text-lg font-bold text-tertiary-brand-container leading-none">
            {avgMargin}%
          </span>
        </div>

        <div className="flex items-center gap-3 pl-3 border-l border-outline-brand-variant/40">
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-xs font-semibold text-primary-brand">Muhammad Jhons</span>
            <span className="text-[0.625rem] text-on-surface-brand-variant">Logistics Executive</span>
          </div>

          <div className="relative group cursor-pointer">
            <img
              alt="User profile avatar"
              className="w-[2.5rem] h-[2.5rem] rounded-full border border-outline-brand-variant/80 shadow-inner object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW1R00eSlEKyyriW7MCJeqCgAb9DNL8CM1YusM0N9yvmgfngSlhat673X0fy4YDGCfzq-CnqaHL0zVQz_t-BLgA7AjdyHURZk8t8an-O3Z2VRH2csrwORJmWRJN2jXa-FvJm5-aCebRbhYWJ9PtLn541Ib-RjBTX8bnbqyGcNnsLL36poeXfcSGa-6Ot7ql4TFjDcQDBPFVoHKwpQdXh6p2OQZQbX9O_amOmhbpUv-Uye9UpTziDn5"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-[0.75rem] h-[0.75rem] bg-tertiary-brand-container border-2 border-white rounded-full" />
          </div>
        </div>
      </div>
    </header>
  );
}
