import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { dashboardStats, financialTransactions } from "@/lib/mock-data";
import { paymentStatusLabels, statusColors } from "@/lib/labels";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function FinanceiroPage() {
  const income = financialTransactions.filter((t) => t.type === "INCOME");
  const expenses = financialTransactions.filter((t) => t.type === "EXPENSE");
  const totalIncome = income.reduce((s, t) => s + t.amount, 0);
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);

  return (
    <>
      <DashboardHeader
        title="Financeiro"
        description="Receitas, despesas, comissões, repasses e fluxo de caixa"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Receitas do Mês</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">
              {formatCurrency(dashboardStats.monthlyRevenue)}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Despesas do Mês</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {formatCurrency(dashboardStats.monthlyExpenses)}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Saldo</p>
            <p className="mt-1 text-2xl font-bold text-zinc-900">
              {formatCurrency(
                dashboardStats.monthlyRevenue - dashboardStats.monthlyExpenses
              )}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Pagamentos Atrasados</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">
              {dashboardStats.overduePayments}
            </p>
          </div>
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="border-b border-zinc-100 px-6 py-4">
              <h2 className="font-semibold text-emerald-700">Receitas</h2>
              <p className="text-sm text-zinc-500">
                Total: {formatCurrency(totalIncome)}
              </p>
            </div>
            <div className="divide-y divide-zinc-50">
              {income.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-6 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {tx.description}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {tx.category} • Venc. {formatDate(tx.dueDate)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-emerald-600">
                      +{formatCurrency(tx.amount)}
                    </p>
                    <Badge className={`mt-1 ${statusColors[tx.status]}`}>
                      {paymentStatusLabels[tx.status]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="border-b border-zinc-100 px-6 py-4">
              <h2 className="font-semibold text-red-700">Despesas</h2>
              <p className="text-sm text-zinc-500">
                Total: {formatCurrency(totalExpenses)}
              </p>
            </div>
            <div className="divide-y divide-zinc-50">
              {expenses.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-6 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {tx.description}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {tx.category} • Venc. {formatDate(tx.dueDate)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600">
                      -{formatCurrency(tx.amount)}
                    </p>
                    <Badge className={`mt-1 ${statusColors[tx.status]}`}>
                      {paymentStatusLabels[tx.status]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
