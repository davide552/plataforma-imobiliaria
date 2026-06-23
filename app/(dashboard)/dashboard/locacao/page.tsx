import { Plus } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { rentalContracts } from "@/lib/mock-data";
import { contractStatusLabels, statusColors } from "@/lib/labels";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function LocacaoPage() {
  const activeContracts = rentalContracts.filter((c) => c.status === "ACTIVE");
  const totalRent = activeContracts.reduce((sum, c) => sum + c.rentAmount, 0);

  return (
    <>
      <DashboardHeader
        title="Administração de Locação"
        description="Contratos, boletos, repasses, reajustes e DIMOB"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Contratos Ativos</p>
            <p className="mt-1 text-2xl font-bold text-zinc-900">
              {activeContracts.length}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Receita Mensal (Aluguéis)</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">
              {formatCurrency(totalRent)}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-sm text-zinc-500">Reajustes Próximos</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">2</p>
          </div>
        </div>

        <div className="mb-6 flex justify-end">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Novo Contrato
          </button>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <th className="px-6 py-3">Contrato</th>
                  <th className="px-6 py-3">Imóvel</th>
                  <th className="px-6 py-3">Inquilino</th>
                  <th className="px-6 py-3">Proprietário</th>
                  <th className="px-6 py-3">Aluguel</th>
                  <th className="px-6 py-3">Vigência</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rentalContracts.map((contract) => (
                  <tr
                    key={contract.id}
                    className="border-b border-zinc-50 hover:bg-zinc-50"
                  >
                    <td className="px-6 py-4 font-mono text-xs font-medium text-zinc-900">
                      {contract.contractNumber}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {contract.property}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {contract.tenant}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {contract.owner}
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {formatCurrency(contract.rentAmount)}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {formatDate(contract.startDate)} —{" "}
                      {formatDate(contract.endDate)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={statusColors[contract.status]}>
                        {contractStatusLabels[contract.status]}
                      </Badge>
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
