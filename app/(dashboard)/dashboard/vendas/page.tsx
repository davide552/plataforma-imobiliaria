import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { saleDeals } from "@/lib/mock-data";
import { saleStageLabels, statusColors } from "@/lib/labels";
import { formatCurrency, formatDate } from "@/lib/utils";

const saleStages = [
  "PROSPECTING",
  "VISIT",
  "PROPOSAL",
  "DOCUMENTATION",
  "FINANCING",
  "CONTRACT",
] as const;

export default function VendasPage() {
  return (
    <>
      <DashboardHeader
        title="Gestão de Vendas"
        description="Pipeline de vendas, propostas, documentação e comissões"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-8 grid gap-4 overflow-x-auto lg:grid-cols-6">
          {saleStages.map((stage) => {
            const deals = saleDeals.filter((d) => d.stage === stage);
            return (
              <div key={stage} className="min-w-[220px]">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {saleStageLabels[stage]}
                  </h3>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">
                    {deals.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {deals.map((deal) => (
                    <Card key={deal.id} className="p-3">
                      <p className="text-sm font-medium text-zinc-900">
                        {deal.client}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                        {deal.property}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-blue-600">
                        {formatCurrency(deal.offerPrice)}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        {deal.broker}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <th className="px-6 py-3">Cliente</th>
                  <th className="px-6 py-3">Imóvel</th>
                  <th className="px-6 py-3">Proposta</th>
                  <th className="px-6 py-3">Corretor</th>
                  <th className="px-6 py-3">Etapa</th>
                  <th className="px-6 py-3">Atualizado</th>
                </tr>
              </thead>
              <tbody>
                {saleDeals.map((deal) => (
                  <tr
                    key={deal.id}
                    className="border-b border-zinc-50 hover:bg-zinc-50"
                  >
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {deal.client}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{deal.property}</td>
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {formatCurrency(deal.offerPrice)}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{deal.broker}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          statusColors[deal.stage] ?? "bg-zinc-100 text-zinc-600"
                        }
                      >
                        {saleStageLabels[deal.stage]}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {formatDate(deal.updatedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
