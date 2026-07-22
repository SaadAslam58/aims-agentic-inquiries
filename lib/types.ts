export type InquiryStatus =
  | "Processing"
  | "Extraction Complete"
  | "Calculating Cost"
  | "Pending Approval"
  | "Approved";

export interface Inquiry {
  id: number;
  refId: string;
  customer: string;
  receivedDate: string;
  subject: string;
  status: InquiryStatus;
  urgency: "Normal" | "High";
}

export interface SpecData {
  id: string;
  sku: string;
  itemDescription: string;
  isNewOrder: boolean;
  confidenceScore: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  forecastQuantity: number;
  targetDate: string;
  materialComposition: {
    text: string;
    outer: string;
    inner: string;
  };
  plyCount: number;
}

export interface CostComponent {
  name: string;
  cost: number;
}

export interface CostCategory {
  category: "Raw Materials" | "Production" | "Overhead & Wastage";
  components: CostComponent[];
  total: number;
}

export interface MarketVariable {
  name: string;
  rate: string;
  lastUpdated: string;
  trend: string;
  trendDirection: "up" | "down" | "stable";
}

export interface QuotationItem {
  id: string;
  sku: string;
  title: string;
  description: string;
  specs: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
}

export type AppView = "dashboard" | "extraction" | "calculation" | "approval" | "inventory";
