"use client";
import { useState } from "react";
import { Inquiry, InquiryStatus, AppView } from "../lib/types";

interface DashboardViewProps {
  inquiries: Inquiry[];
  setView: (view: AppView) => void;
  setSelectedInquiry: (inquiry: Inquiry) => void;
  searchQuery: string;
}

export default function DashboardView({
  inquiries,
  setView,
  setSelectedInquiry,
  searchQuery,
}: DashboardViewProps) {
  const [selectedStatus, setSelectedStatus] = useState<InquiryStatus | "All">("All");
  const [urgencyFilter, setUrgencyFilter] = useState<"All" | "High" | "Normal">("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredInquiries = inquiries.filter((inquiry) => {
    const matchesSearch =
      inquiry.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.refId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || inquiry.status === selectedStatus;
    const matchesUrgency = urgencyFilter === "All" || inquiry.urgency === urgencyFilter;
    return matchesSearch && matchesStatus && matchesUrgency;
  });

  const handleReview = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    if (inquiry.status === "Pending Approval") {
      setView("calculation");
    } else if (inquiry.status === "Approved") {
      setView("approval");
    } else {
      setView("extraction");
    }
  };

  const getStatusBadgeClass = (status: InquiryStatus) => {
    switch (status) {
      case "Processing":
        return "bg-secondary-brand-container/30 text-on-secondary-brand-container border-secondary-brand-container/50";
      case "Extraction Complete":
        return "bg-tertiary-brand-container/10 text-on-tertiary-brand-container border-tertiary-brand-container/30";
      case "Calculating Cost":
        return "bg-secondary-brand-container/20 text-on-secondary-brand-container border-secondary-brand-container/40";
      case "Pending Approval":
        return "bg-[#fff3cd] text-[#856404] border-[#ffeeba]";
      case "Approved":
        return "bg-tertiary-brand-container/20 text-on-tertiary-brand-container border-tertiary-brand-container/40";
      default:
        return "bg-surface-brand text-on-surface-brand-variant border-outline-brand-variant";
    }
  };

  const getStatusDotColor = (status: InquiryStatus) => {
    switch (status) {
      case "Processing":
        return "bg-secondary-brand";
      case "Extraction Complete":
        return "bg-on-tertiary-brand-container";
      case "Calculating Cost":
        return "bg-secondary-brand";
      case "Pending Approval":
        return "bg-[#ffc107]";
      case "Approved":
        return "bg-on-tertiary-brand-container";
      default:
        return "bg-outline-brand";
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary-brand m-0">
            Recent Inquiries
          </h2>
          <p className="text-xs text-on-surface-brand-variant mt-1">
            Overview of client emails parsed and automated spec pipelines
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setUrgencyFilter(urgencyFilter === "High" ? "All" : "High")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border flex items-center gap-1.5 transition-all ${
              urgencyFilter === "High"
                ? "bg-error-brand-container text-on-error-brand-container border-error-brand-container"
                : "bg-white border-outline-brand-variant text-on-surface-brand hover:bg-surface-brand-container-low"
            }`}
          >
            <span className="material-symbols-outlined text-[0.875rem]">priority_high</span>
            {urgencyFilter === "High" ? "Urgent Active" : "Filter Urgent"}
          </button>
        </div>
      </div>

      <div className="bg-white border border-outline-brand-variant rounded-lg overflow-hidden shadow-sm flex flex-col">
        <div className="p-3 border-b border-outline-brand-variant bg-surface-brand-container-low flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1 bg-white border border-outline-brand-variant rounded-md px-2 py-1">
              <span className="text-xs font-semibold text-on-surface-brand-variant">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as InquiryStatus | "All")}
                className="text-xs font-semibold text-primary-brand bg-transparent border-none focus:ring-0 cursor-pointer py-0 pr-6 pl-1"
              >
                <option value="All">All Inquiries</option>
                <option value="Processing">Processing</option>
                <option value="Extraction Complete">Extraction Complete</option>
                <option value="Calculating Cost">Calculating Cost</option>
                <option value="Pending Approval">Pending Approval</option>
                <option value="Approved">Approved</option>
              </select>
            </div>

            <button
              onClick={() => setSelectedStatus("All")}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                selectedStatus === "All"
                  ? "bg-primary-brand text-white"
                  : "bg-white hover:bg-surface-brand border border-outline-brand-variant text-on-surface-brand-variant"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedStatus("Pending Approval")}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                selectedStatus === "Pending Approval"
                  ? "bg-[#ffc107]/20 text-[#856404] font-semibold border border-[#ffc107]/50"
                  : "bg-white hover:bg-surface-brand border border-outline-brand-variant text-on-surface-brand-variant"
              }`}
            >
              Pending Approval
            </button>
            <button
              onClick={() => setSelectedStatus("Processing")}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                selectedStatus === "Processing"
                  ? "bg-secondary-brand text-white"
                  : "bg-white hover:bg-surface-brand border border-outline-brand-variant text-on-surface-brand-variant"
              }`}
            >
              Processing
            </button>
          </div>

          <div className="text-xs text-on-surface-brand-variant font-medium">
            Showing {filteredInquiries.length === 0 ? "0" : `1-${filteredInquiries.length}`} of {filteredInquiries.length}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[50rem]">
            <thead>
              <tr className="bg-surface-brand border-b border-outline-brand-variant">
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4 w-[3rem] text-center">#</th>
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4">Customer</th>
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4">Received Date</th>
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4">Subject</th>
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4">Status</th>
                <th className="text-[0.6875rem] font-bold tracking-wider text-on-surface-brand-variant uppercase py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-brand-variant/40">
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-on-surface-brand-variant font-medium bg-surface-brand-container-lowest">
                    <span className="material-symbols-outlined text-4xl text-outline-brand-variant mb-2">inbox_customize</span>
                    <p>No inquiries found matching selected filters or search terms.</p>
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inquiry, idx) => (
                  <tr
                    key={inquiry.id}
                    className={`hover:bg-surface-brand-container-low transition-colors group ${
                      inquiry.urgency === "High" ? "bg-error-brand-container/5" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4 text-xs font-semibold text-on-surface-brand-variant text-center">{idx + 1}</td>
                    <td className="py-3.5 px-4 text-sm text-on-surface-brand font-semibold">
                      <div className="flex items-center gap-1.5">
                        {inquiry.customer}
                        {inquiry.urgency === "High" && (
                          <span className="bg-error-brand-container text-on-error-brand-container text-[0.5625rem] font-bold px-1.5 py-0.5 rounded border border-error-brand-container/30 uppercase">
                            Urgent
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-on-surface-brand-variant">{inquiry.receivedDate}</td>
                    <td className="py-3.5 px-4 text-xs text-on-surface-brand max-w-[20rem] truncate font-medium">{inquiry.subject}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border ${getStatusBadgeClass(inquiry.status)}`}>
                        <span className={`w-2 h-2 rounded-full ${getStatusDotColor(inquiry.status)}`} />
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {inquiry.status === "Pending Approval" ? (
                        <button
                          onClick={() => handleReview(inquiry)}
                          className="inline-flex items-center justify-end gap-1 px-3 py-1 bg-primary-brand text-white hover:bg-secondary-brand font-semibold text-xs rounded transition-all active:scale-95 shadow-sm"
                        >
                          <span className="material-symbols-outlined text-[0.875rem]">visibility</span>
                          Review
                        </button>
                      ) : (
                        <button
                          onClick={() => handleReview(inquiry)}
                          className="text-secondary-brand hover:text-primary-brand font-semibold text-xs py-1 px-2.5 rounded hover:bg-secondary-brand-container/20 opacity-0 group-hover:opacity-100 transition-all duration-150"
                        >
                          Quick View
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-t border-outline-brand-variant bg-surface-brand flex items-center justify-between text-xs text-on-surface-brand-variant font-medium">
          <button
            onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
            className="hover:text-primary-brand px-2 py-1 border border-outline-brand-variant/50 bg-white rounded flex items-center gap-1 hover:bg-surface-brand-container disabled:opacity-50 transition-colors"
            disabled={currentPage === 1}
          >
            <span className="material-symbols-outlined text-[1rem]">chevron_left</span> Prev
          </button>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold transition-all ${
                  currentPage === p
                    ? "bg-secondary-brand text-white"
                    : "hover:bg-surface-brand-container-high text-on-surface-brand border border-outline-brand-variant/40"
                }`}
              >
                {p}
              </button>
            ))}
            <span className="px-1 py-0.5">...</span>
            <button
              onClick={() => setCurrentPage(5)}
              className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold transition-all ${
                currentPage === 5
                  ? "bg-secondary-brand text-white"
                  : "hover:bg-surface-brand-container-high text-on-surface-brand border border-outline-brand-variant/40"
              }`}
            >
              5
            </button>
          </div>
          <button
            onClick={() => setCurrentPage((c) => Math.min(5, c + 1))}
            className="hover:text-primary-brand px-2 py-1 border border-outline-brand-variant/50 bg-white rounded flex items-center gap-1 hover:bg-surface-brand-container transition-colors"
          >
            Next <span className="material-symbols-outlined text-[1rem]">chevron_right</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-outline-brand-variant p-4 rounded-lg flex items-start gap-4 shadow-xs">
          <div className="p-2.5 rounded bg-primary-brand-container text-on-primary-brand-container shrink-0">
            <span className="material-symbols-outlined text-lg">memory</span>
          </div>
          <div className="min-w-0">
            <h4 className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase m-0">SYSTEM STATUS</h4>
            <p className="text-sm text-on-surface-brand font-bold mt-1">Extraction Engine Active</p>
            <p className="font-mono text-[0.625rem] text-on-surface-brand-variant mt-1.5">
              Latency: <span className="text-secondary-brand font-semibold">42ms</span> | Accuracy: <span className="text-tertiary-brand-container font-semibold">99.2%</span>
            </p>
          </div>
        </div>
        <div className="bg-white border border-outline-brand-variant p-4 rounded-lg flex items-start gap-4 shadow-xs">
          <div className="p-2.5 rounded bg-[#e8f0fe] text-secondary-brand shrink-0">
            <span className="material-symbols-outlined text-lg">layers</span>
          </div>
          <div className="min-w-0">
            <h4 className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase m-0">COMPOSITION DATABASE</h4>
            <p className="text-sm text-on-surface-brand font-bold mt-1">84+ Managed SKU Formats</p>
            <p className="font-mono text-[0.625rem] text-on-surface-brand-variant mt-1.5">
              Corrugation setups synced: <span className="text-secondary-brand font-semibold">100%</span>
            </p>
          </div>
        </div>
        <div className="bg-white border border-outline-brand-variant p-4 rounded-lg flex items-start gap-4 shadow-xs">
          <div className="p-2.5 rounded bg-[#e6f4ea] text-on-tertiary-brand-container shrink-0">
            <span className="material-symbols-outlined text-lg">electric_bolt</span>
          </div>
          <div className="min-w-0">
            <h4 className="text-[0.625rem] font-bold tracking-wider text-on-surface-brand-variant uppercase m-0">CONVERSION VELOCITY</h4>
            <p className="text-sm text-on-surface-brand font-bold mt-1">Avg. 2.4 Hrs Email-to-Quote</p>
            <p className="font-mono text-[0.625rem] text-on-surface-brand-variant mt-1.5">
              Process Efficiency: <span className="text-tertiary-brand-container font-semibold">94.8% SLA</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
