import { Plus } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Card } from "@/components/ui/card";

const clients = [
  { id: "1", name: "Maria Silva", type: "Compradora", email: "maria@email.com", phone: "(48) 99999-1111" },
  { id: "2", name: "Helena Souza", type: "Proprietária", email: "helena@email.com", phone: "(48) 98888-2222" },
  { id: "3", name: "Lucas Ferreira", type: "Inquilino", email: "lucas@email.com", phone: "(48) 97777-3333" },
  { id: "4", name: "Tech Solutions LTDA", type: "Inquilino", email: "contato@tech.com", phone: "(48) 3333-4444" },
  { id: "5", name: "José Antônio", type: "Proprietário", email: "jose@email.com", phone: "(48) 96666-5555" },
  { id: "6", name: "Fernanda Costa", type: "Compradora", email: "fernanda@email.com", phone: "(48) 95555-6666" },
];

const typeColors: Record<string, string> = {
  Compradora: "bg-blue-100 text-blue-800",
  Proprietária: "bg-emerald-100 text-emerald-800",
  Proprietário: "bg-emerald-100 text-emerald-800",
  Inquilino: "bg-purple-100 text-purple-800",
};

export default function ClientesPage() {
  return (
    <>
      <DashboardHeader
        title="Clientes"
        description="Compradores, vendedores, inquilinos e proprietários"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Novo Cliente
          </button>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <th className="px-6 py-3">Nome</th>
                  <th className="px-6 py-3">Tipo</th>
                  <th className="px-6 py-3">E-mail</th>
                  <th className="px-6 py-3">Telefone</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr
                    key={client.id}
                    className="border-b border-zinc-50 hover:bg-zinc-50"
                  >
                    <td className="px-6 py-4 font-medium text-zinc-900">
                      {client.name}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[client.type]}`}
                      >
                        {client.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{client.email}</td>
                    <td className="px-6 py-4 text-zinc-500">{client.phone}</td>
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
