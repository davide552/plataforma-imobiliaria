import type {
  ContractStatus,
  LeadStatus,
  PaymentStatus,
  PropertyPurpose,
  PropertyStatus,
  PropertyType,
  SaleStage,
} from "./types";

export const propertyTypeLabels: Record<PropertyType, string> = {
  APARTMENT: "Apartamento",
  HOUSE: "Casa",
  COMMERCIAL: "Comercial",
  LAND: "Terreno",
  RURAL: "Rural",
  STUDIO: "Studio",
};

export const propertyPurposeLabels: Record<PropertyPurpose, string> = {
  SALE: "Venda",
  RENT: "Locação",
  BOTH: "Venda e Locação",
};

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  AVAILABLE: "Disponível",
  RESERVED: "Reservado",
  SOLD: "Vendido",
  RENTED: "Alugado",
  INACTIVE: "Inativo",
};

export const leadStatusLabels: Record<LeadStatus, string> = {
  NEW: "Novo",
  CONTACTED: "Contatado",
  QUALIFIED: "Qualificado",
  VISIT_SCHEDULED: "Visita Agendada",
  PROPOSAL: "Proposta",
  NEGOTIATION: "Negociação",
  WON: "Ganho",
  LOST: "Perdido",
};

export const saleStageLabels: Record<SaleStage, string> = {
  PROSPECTING: "Prospecção",
  VISIT: "Visita",
  PROPOSAL: "Proposta",
  DOCUMENTATION: "Documentação",
  FINANCING: "Financiamento",
  CONTRACT: "Contrato",
  CLOSED: "Fechado",
  CANCELLED: "Cancelado",
};

export const contractStatusLabels: Record<ContractStatus, string> = {
  DRAFT: "Rascunho",
  ACTIVE: "Ativo",
  RENEWED: "Renovado",
  TERMINATED: "Rescindido",
  EXPIRED: "Expirado",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  PENDING: "Pendente",
  PAID: "Pago",
  OVERDUE: "Atrasado",
  CANCELLED: "Cancelado",
};

export const statusColors: Record<string, string> = {
  AVAILABLE: "bg-emerald-100 text-emerald-800",
  RESERVED: "bg-amber-100 text-amber-800",
  SOLD: "bg-blue-100 text-blue-800",
  RENTED: "bg-purple-100 text-purple-800",
  INACTIVE: "bg-zinc-100 text-zinc-600",
  NEW: "bg-sky-100 text-sky-800",
  CONTACTED: "bg-indigo-100 text-indigo-800",
  QUALIFIED: "bg-violet-100 text-violet-800",
  VISIT_SCHEDULED: "bg-cyan-100 text-cyan-800",
  PROPOSAL: "bg-amber-100 text-amber-800",
  NEGOTIATION: "bg-orange-100 text-orange-800",
  WON: "bg-emerald-100 text-emerald-800",
  LOST: "bg-red-100 text-red-800",
  DRAFT: "bg-zinc-100 text-zinc-600",
  ACTIVE: "bg-emerald-100 text-emerald-800",
  RENEWED: "bg-blue-100 text-blue-800",
  TERMINATED: "bg-red-100 text-red-800",
  EXPIRED: "bg-zinc-100 text-zinc-600",
  PENDING: "bg-amber-100 text-amber-800",
  PAID: "bg-emerald-100 text-emerald-800",
  OVERDUE: "bg-red-100 text-red-800",
  CANCELLED: "bg-zinc-100 text-zinc-600",
};
