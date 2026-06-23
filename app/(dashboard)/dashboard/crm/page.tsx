import { Plus } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { leads } from "@/lib/mock-data";
import { leadStatusLabels, statusColors } from "@/lib/labels";
import { formatDate } from "@/lib/utils";

const pipelineStages = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "VISIT_SCHEDULED",
  "PROPOSAL",
  "NEGOTIATION",
] as const;

export default function CrmPage() {
  return (
    <>
      <DashboardHeader
        title="CRM Imobiliário"
        description="Gestão de leads, funil de atendimento e corretores"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            {leads.length} leads ativos no funil
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Novo Lead
          </button>
        </div>

        <div className="mb-8 grid gap-4 overflow-x-auto lg:grid-cols-6">
          {pipelineStages.map((stage) => {
            const stageLeads = leads.filter((l) => l.status === stage);
            return (
              <div key={stage} className="min-w-[200px]">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {leadStatusLabels[stage]}
                  </h3>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">
                    {stageLeads.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {stageLeads.map((lead) => (
                    <Card key={lead.id}>
                      <CardContent className="p-3">
                        <p className="text-sm font-medium text-zinc-900">
                          {lead.name}
                        </p>
                        <p className="mt-1 text-xs text-zinc-400">
                          {lead.phone}
                        </p>
                        {lead.propertyTitle && (
                          <p className="mt-2 line-clamp-1 text-xs text-zinc-500">
                            {lead.propertyTitle}
                          </p>
                        )}
                        <p className="mt-2 text-xs text-zinc-400">
                          {lead.broker}
                        </p>
                      </CardContent>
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
                  <th className="px-6 py-3">Lead</th>
                  <th className="px-6 py-3">Contato</th>
                  <th className="px-6 py-3">Origem</th>
                  <th className="px-6 py-3">Corretor</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Data</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-zinc-50 hover:bg-zinc-50"
                  >
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {lead.name}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {lead.email}
                      <br />
                      {lead.phone}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{lead.source}</td>
                    <td className="px-6 py-4 text-zinc-500">{lead.broker}</td>
                    <td className="px-6 py-4">
                      <Badge className={statusColors[lead.status]}>
                        {leadStatusLabels[lead.status]}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {formatDate(lead.createdAt)}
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
