export type PropertyType =
  | "APARTMENT"
  | "HOUSE"
  | "COMMERCIAL"
  | "LAND"
  | "RURAL"
  | "STUDIO";

export type PropertyPurpose = "SALE" | "RENT" | "BOTH";

export type PropertyStatus =
  | "AVAILABLE"
  | "RESERVED"
  | "SOLD"
  | "RENTED"
  | "INACTIVE";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "VISIT_SCHEDULED"
  | "PROPOSAL"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export type SaleStage =
  | "PROSPECTING"
  | "VISIT"
  | "PROPOSAL"
  | "DOCUMENTATION"
  | "FINANCING"
  | "CONTRACT"
  | "CLOSED"
  | "CANCELLED";

export type ContractStatus =
  | "DRAFT"
  | "ACTIVE"
  | "RENEWED"
  | "TERMINATED"
  | "EXPIRED";

export type PaymentStatus = "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";

export interface Property {
  id: string;
  code: string;
  title: string;
  description: string;
  type: PropertyType;
  purpose: PropertyPurpose;
  status: PropertyStatus;
  price: number;
  rentPrice?: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  address: string;
  city: string;
  state: string;
  neighborhood: string;
  featured: boolean;
  image: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: LeadStatus;
  propertyTitle?: string;
  broker: string;
  createdAt: string;
}

export interface SaleDeal {
  id: string;
  client: string;
  property: string;
  stage: SaleStage;
  offerPrice: number;
  broker: string;
  updatedAt: string;
}

export interface RentalContract {
  id: string;
  contractNumber: string;
  property: string;
  tenant: string;
  owner: string;
  status: ContractStatus;
  rentAmount: number;
  startDate: string;
  endDate: string;
  nextAdjustment?: string;
}

export interface FinancialTransaction {
  id: string;
  type: "INCOME" | "EXPENSE";
  category: string;
  description: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
}

export interface DashboardStats {
  totalProperties: number;
  activeListings: number;
  activeContracts: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
  openLeads: number;
  pendingSales: number;
  overduePayments: number;
}
