import Image from "next/image";
import Link from "next/link";
import { Bath, Bed, Car, MapPin, Maximize } from "lucide-react";
import type { Property } from "@/lib/types";
import {
  propertyPurposeLabels,
  propertyStatusLabels,
  propertyTypeLabels,
  statusColors,
} from "@/lib/labels";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
  variant?: "public" | "dashboard";
}

export function PropertyCard({
  property,
  variant = "public",
}: PropertyCardProps) {
  const href =
    variant === "public"
      ? `/imoveis/${property.id}`
      : `/dashboard/imoveis/${property.id}`;

  const displayPrice =
    property.purpose === "RENT"
      ? property.rentPrice
      : property.purpose === "BOTH"
        ? property.price
        : property.price;

  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {property.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-medium text-white">
            Destaque
          </span>
        )}
        <Badge
          className={`absolute right-3 top-3 ${statusColors[property.status]}`}
        >
          {propertyStatusLabels[property.status]}
        </Badge>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span>{propertyTypeLabels[property.type]}</span>
          <span>•</span>
          <span>{propertyPurposeLabels[property.purpose]}</span>
          <span>•</span>
          <span>{property.code}</span>
        </div>

        <h3 className="line-clamp-2 font-semibold text-zinc-900 group-hover:text-blue-600">
          {property.title}
        </h3>

        <p className="flex items-center gap-1 text-sm text-zinc-500">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {property.neighborhood}, {property.city}
        </p>

        <div className="flex items-center gap-4 text-sm text-zinc-500">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" />
              {property.bedrooms}
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" />
              {property.bathrooms}
            </span>
          )}
          {property.parking > 0 && (
            <span className="flex items-center gap-1">
              <Car className="h-3.5 w-3.5" />
              {property.parking}
            </span>
          )}
          {property.area > 0 && (
            <span className="flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5" />
              {property.area}m²
            </span>
          )}
        </div>

        <div className="border-t border-zinc-100 pt-3">
          <p className="text-lg font-bold text-blue-600">
            {property.purpose === "RENT"
              ? `${formatCurrency(property.rentPrice ?? 0)}/mês`
              : formatCurrency(displayPrice ?? 0)}
          </p>
          {property.purpose === "BOTH" && property.rentPrice && (
            <p className="text-xs text-zinc-400">
              Locação: {formatCurrency(property.rentPrice)}/mês
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
