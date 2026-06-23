import {
  AlertTriangle,
  Building2,
  DollarSign,
  FileKey,
  TrendingUp,
  UserSearch,
} from "lucide-react";
import Link from "next/link";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  dashboardStats,
  financialTransactions,
  leads,
  rentalContracts,
  saleDeals,
} from "@/lib/mock-data";
import {
  contractStatusLabels,
  leadStatusLabels,
  paymentStatusLabels,
  saleStageLabels,
  statusColors,
} from "@/lib/labels";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const recentLeads = leads.slice(0, 4);
  const upcomingAdjustments = rentalContracts.filter(
    (c) => c.nextAdjustment && c.status === "ACTIVE"
  );
  const overduePayments = financialTransactions.filter(
    (t) => t.status === "OVERDUE"
  );

  return (
    <>
      <DashboardHeader
        title="Visão Geral"
        description="Resumo da operação da imobiliária"
      />

      <div className="flex-1 space-y-6 overflow-auto p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Imóveis Ativos"
            value={String(dashboardStats.activeListings)}
            description={`${dashboardStats.totalProperties} no total`}
            icon={Building2}
            trend={{ value: "+12 este mês", positive: true }}
          />
          <StatCard
            title="Contratos de Locação"
            value={String(dashboardStats.activeContracts)}
            description="Contratos vigentes"
            icon={FileKey}
          />
          <StatCard
            title="Receita do Mês"
            value={formatCurrency(dashboardStats.monthlyRevenue)}
            icon={TrendingUp}
            trend={{ value: "+8,2% vs mês anterior", positive: true }}
          />
          <StatCard
            title="Leads Abertos"
            value={String(dashboardStats.openLeads)}
            description={`${dashboardStats.pendingSales} vendas em andamento`}
            icon={UserSearch}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-zinc-900">Leads Recentes</h2>
                <Link
                  href="/dashboard/crm"
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Ver todos
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between rounded-lg border border-zinc-100 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {lead.name}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {lead.broker} • {lead.source}
                    </p>
                  </div>
                  <Badge className={statusColors[lead.status]}>
                    {leadStatusLabels[lead.status]}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-zinc-900">
                  Vendas em Andamento
                </h2>
                <Link
                  href="/dashboard/vendas"
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Ver pipeline
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {saleDeals.map((deal) => (
                <div
                  key={deal.id}
                  className="flex items-center justify-between rounded-lg border border-zinc-100 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {deal.client}
                    </p>
                    <p className="text-xs text-zinc-400">{deal.property}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={statusColors[deal.stage] ?? "bg-zinc-100 text-zinc-600"}>
                      {saleStageLabels[deal.stage]}
                    </Badge>
                    <p className="mt-1 text-xs font-medium text-zinc-600">
                      {formatCurrency(deal.offerPrice)}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <h2 className="flex items-center gap-2 font-semibold text-zinc-900">
                <DollarSign className="h-4 w-4 text-emerald-600" />
                Financeiro
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Receitas</span>
                <span className="font-semibold text-emerald-600">
                  {formatCurrency(dashboardStats.monthlyRevenue)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Despesas</span>
                <span className="font-semibold text-red-600">
                  {formatCurrency(dashboardStats.monthlyExpenses)}
                </span>
              </div>
              <div className="border-t border-zinc-100 pt-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-zinc-700">Saldo</span>
                  <span className="font-bold text-zinc-900">
                    {formatCurrency(
                      dashboardStats.monthlyRevenue -
                        dashboardStats.monthlyExpenses
                    )}
                  </span>
                </div>
              </div>
              <Link
                href="/dashboard/financeiro"
                className="block text-center text-sm text-blue-600 hover:text-blue-700"
              >
                Ver extrato completo
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="flex items-center gap-2 font-semibold text-zinc-900">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Alertas
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              {overduePayments.map((tx) => (
                <div
                  key={tx.id}
                  className="rounded-lg border border-red-100 bg-red-50 p-3"
                >
                  <p className="text-sm font-medium text-red-800">
                    Pagamento atrasado
                  </p>
                  <p className="text-xs text-red-600">{tx.description}</p>
                </div>
              ))}
              {upcomingAdjustments.slice(0, 2).map((contract) => (
                <div
                  key={contract.id}
                  className="rounded-lg border border-amber-100 bg-amber-50 p-3"
                >
                  <p className="text-sm font-medium text-amber-800">
                    Reajuste próximo
                  </p>
                  <p className="text-xs text-amber-600">
                    {contract.property} —{" "}
                    {contract.nextAdjustment &&
                      formatDate(contract.nextAdjustment)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-zinc-900">
                Últimas Movimentações
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              {financialTransactions.slice(0, 4).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-medium text-zinc-800">
                      {tx.description}
                    </p>
                    <Badge className={`mt-1 ${statusColors[tx.status]}`}>
                      {paymentStatusLabels[tx.status]}
                    </Badge>
                  </div>
                  <span
                    className={
                      tx.type === "INCOME"
                        ? "font-semibold text-emerald-600"
                        : "font-semibold text-red-600"
                    }
                  >
                    {tx.type === "INCOME" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
