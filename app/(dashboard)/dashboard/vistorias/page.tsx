import { Plus } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

const inspections = [
  {
    id: "1",
    property: "Studio mobiliado — Trindade",
    type: "Entrada",
    status: "COMPLETED",
    scheduledAt: "2026-06-15",
    inspector: "Paulo Vistoriador",
  },
  {
    id: "2",
    property: "Casa em condomínio — Kobrasol",
    type: "Entrada",
    status: "SCHEDULED",
    scheduledAt: "2026-06-28",
    inspector: "Ana Vistoriadora",
  },
  {
    id: "3",
    property: "Apt. 2 quartos — Centro",
    type: "Saída",
    status: "IN_PROGRESS",
    scheduledAt: "2026-06-23",
    inspector: "Paulo Vistoriador",
  },
  {
    id: "4",
    property: "Sala comercial — Centro",
    type: "Periódica",
    status: "SCHEDULED",
    scheduledAt: "2026-07-05",
    inspector: "Ana Vistoriadora",
  },
];

const statusLabels: Record<string, string> = {
  SCHEDULED: "Agendada",
  IN_PROGRESS: "Em Andamento",
  COMPLETED: "Concluída",
  CANCELLED: "Cancelada",
};

const statusColors: Record<string, string> = {
  SCHEDULED: "bg-sky-100 text-sky-800",
  IN_PROGRESS: "bg-amber-100 text-amber-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-zinc-100 text-zinc-600",
};

export default function VistoriasPage() {
  return (
    <>
      <DashboardHeader
        title="Vistorias"
        description="Laudos fotográficos, entrada, saída e vistorias periódicas"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Agendar Vistoria
          </button>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <th className="px-6 py-3">Imóvel</th>
                  <th className="px-6 py-3">Tipo</th>
                  <th className="px-6 py-3">Vistoriador</th>
                  <th className="px-6 py-3">Data</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {inspections.map((inspection) => (
                  <tr
                    key={inspection.id}
                    className="border-b border-zinc-50 hover:bg-zinc-50"
                  >
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {inspection.property}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {inspection.type}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {inspection.inspector}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {formatDate(inspection.scheduledAt)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={statusColors[inspection.status]}>
                        {statusLabels[inspection.status]}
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
