import { PropertyCard } from "@/components/properties/property-card";
import { properties } from "@/lib/mock-data";

export default function ImoveisPublicPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Imóveis</h1>
        <p className="mt-2 text-zinc-500">
          Encontre o imóvel ideal para comprar ou alugar
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {["Todos", "Venda", "Locação", "Apartamento", "Casa", "Comercial"].map(
          (filter, i) => (
            <button
              key={filter}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                i === 0
                  ? "bg-blue-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
