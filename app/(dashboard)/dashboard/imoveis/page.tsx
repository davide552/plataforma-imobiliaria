import { Plus } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { PropertyCard } from "@/components/properties/property-card";
import { properties } from "@/lib/mock-data";

export default function ImoveisPage() {
  return (
    <>
      <DashboardHeader
        title="Imóveis"
        description="Gerencie o cadastro e publicação de imóveis"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2">
            {["Todos", "Venda", "Locação", "Disponíveis"].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  filter === "Todos"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Novo Imóvel
          </button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              variant="dashboard"
            />
          ))}
        </div>
      </div>
    </>
  );
}
