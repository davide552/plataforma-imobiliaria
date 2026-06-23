import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  Bed,
  Car,
  MapPin,
  Maximize,
  MessageCircle,
  Phone,
} from "lucide-react";
import { properties } from "@/lib/mock-data";
import {
  propertyPurposeLabels,
  propertyStatusLabels,
  propertyTypeLabels,
  statusColors,
} from "@/lib/labels";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  const displayPrice =
    property.purpose === "RENT"
      ? property.rentPrice
      : property.price;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        href="/imoveis"
        className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para imóveis
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={statusColors[property.status]}>
                {propertyStatusLabels[property.status]}
              </Badge>
              <span className="text-sm text-zinc-500">
                {propertyTypeLabels[property.type]} •{" "}
                {propertyPurposeLabels[property.purpose]} • {property.code}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              {property.title}
            </h1>

            <p className="flex items-center gap-2 text-zinc-500">
              <MapPin className="h-4 w-4" />
              {property.address}, {property.neighborhood} — {property.city}/
              {property.state}
            </p>

            <div className="flex flex-wrap gap-6 border-y border-zinc-100 py-4">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-2 text-zinc-600">
                  <Bed className="h-5 w-5 text-zinc-400" />
                  {property.bedrooms} quartos
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="flex items-center gap-2 text-zinc-600">
                  <Bath className="h-5 w-5 text-zinc-400" />
                  {property.bathrooms} banheiros
                </span>
              )}
              {property.parking > 0 && (
                <span className="flex items-center gap-2 text-zinc-600">
                  <Car className="h-5 w-5 text-zinc-400" />
                  {property.parking} vagas
                </span>
              )}
              {property.area > 0 && (
                <span className="flex items-center gap-2 text-zinc-600">
                  <Maximize className="h-5 w-5 text-zinc-400" />
                  {property.area}m²
                </span>
              )}
            </div>

            <div>
              <h2 className="mb-2 text-lg font-semibold text-zinc-900">
                Descrição
              </h2>
              <p className="leading-relaxed text-zinc-600">
                {property.description}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-zinc-500">
              {property.purpose === "RENT" ? "Aluguel" : "Valor"}
            </p>
            <p className="mt-1 text-3xl font-bold text-blue-600">
              {property.purpose === "RENT"
                ? `${formatCurrency(property.rentPrice ?? 0)}/mês`
                : formatCurrency(displayPrice ?? 0)}
            </p>
            {property.purpose === "BOTH" && property.rentPrice && (
              <p className="mt-1 text-sm text-zinc-400">
                Locação: {formatCurrency(property.rentPrice)}/mês
              </p>
            )}

            <div className="mt-6 space-y-3">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" />
                Tenho interesse
              </button>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                <Phone className="h-4 w-4" />
                Agendar visita
              </button>
            </div>

            <div className="mt-6 border-t border-zinc-100 pt-4">
              <p className="text-xs text-zinc-400">
                Ao entrar em contato, um corretor da imobiliária retornará em
                até 24 horas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
