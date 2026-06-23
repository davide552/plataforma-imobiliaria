import {
  Building2,
  ClipboardCheck,
  DollarSign,
  FileKey,
  Home,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  Users,
  UserSearch,
} from "lucide-react";

export const dashboardNav = [
  {
    title: "Visão Geral",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Imóveis",
    href: "/dashboard/imoveis",
    icon: Building2,
  },
  {
    title: "CRM",
    href: "/dashboard/crm",
    icon: UserSearch,
  },
  {
    title: "Vendas",
    href: "/dashboard/vendas",
    icon: ShoppingBag,
  },
  {
    title: "Locação",
    href: "/dashboard/locacao",
    icon: FileKey,
  },
  {
    title: "Financeiro",
    href: "/dashboard/financeiro",
    icon: DollarSign,
  },
  {
    title: "Clientes",
    href: "/dashboard/clientes",
    icon: Users,
  },
  {
    title: "Vistorias",
    href: "/dashboard/vistorias",
    icon: ClipboardCheck,
  },
  {
    title: "Configurações",
    href: "/dashboard/configuracoes",
    icon: Settings,
  },
] as const;

export const publicNav = [
  { title: "Início", href: "/" },
  { title: "Imóveis", href: "/imoveis" },
  { title: "Sobre", href: "/sobre" },
  { title: "Contato", href: "/contato" },
] as const;

export const portalLink = {
  title: "Área da Imobiliária",
  href: "/dashboard",
  icon: Home,
};
