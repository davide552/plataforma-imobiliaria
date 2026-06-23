import Link from "next/link";
import { ArrowRight, Building2, DollarSign, FileKey, UserSearch } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { properties } from "@/lib/mock-data";

const features = [
  {
    icon: Building2,
    title: "Gestão de Imóveis",
    description:
      "Cadastro completo, fotos, documentos e publicação automática no portal.",
  },
  {
    icon: UserSearch,
    title: "CRM Imobiliário",
    description:
      "Funil de vendas, distribuição de leads, metas e acompanhamento de corretores.",
  },
  {
    icon: FileKey,
    title: "Administração de Locação",
    description:
      "Contratos, boletos, repasses, reajustes, DIMOB e área do inquilino.",
  },
  {
    icon: DollarSign,
    title: "Financeiro Integrado",
    description:
      "Controle de receitas, despesas, comissões e fluxo de caixa em tempo real.",
  },
];

export default function HomePage() {
  const featured = properties.filter((p) => p.featured);

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium text-blue-200">
              Plataforma completa para imobiliárias
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Gerencie vendas, locações e financeiro em um só lugar
            </h1>
            <p className="mt-6 text-lg text-blue-100">
              Sistema integrado com CRM, contratos, boletos, repasses e portal
              de imóveis. Tudo que sua imobiliária precisa para crescer.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/imoveis"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                Ver imóveis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Acessar o sistema
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-zinc-900">
            Módulos integrados
          </h2>
          <p className="mt-2 text-zinc-500">
            Uma plataforma completa, do lead ao repasse financeiro
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <feature.icon className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-zinc-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">
                Imóveis em destaque
              </h2>
              <p className="mt-1 text-zinc-500">
                Confira as melhores oportunidades
              </p>
            </div>
            <Link
              href="/imoveis"
              className="hidden items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 sm:flex"
            >
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
