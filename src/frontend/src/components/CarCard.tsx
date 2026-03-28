import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Fuel, Gauge, Heart, MapPin } from "lucide-react";
import { useState } from "react";
import type { CarListing } from "../backend.d";

const BRAND_COLORS: Record<string, string> = {
  "Maruti Suzuki": "oklch(0.50 0.15 145)",
  Tata: "oklch(0.45 0.18 250)",
  Mahindra: "oklch(0.42 0.16 30)",
  Hyundai: "oklch(0.48 0.16 235)",
  Honda: "oklch(0.50 0.20 15)",
  Toyota: "oklch(0.45 0.18 20)",
};

function formatPrice(price: bigint): string {
  const num = Number(price);
  if (num >= 100000) {
    return `\u20b9${(num / 100000).toFixed(2)} L`;
  }
  return `\u20b9${num.toLocaleString("en-IN")}`;
}

function CarPlaceholder({ brand }: { brand: string }) {
  const color = BRAND_COLORS[brand] || "oklch(0.50 0.10 250)";
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center"
      style={{
        background: `linear-gradient(135deg, ${color}, oklch(0.25 0.04 228))`,
      }}
    >
      <div className="text-white/20 text-6xl font-bold">{brand.charAt(0)}</div>
      <div className="text-white/40 text-xs mt-1">{brand}</div>
    </div>
  );
}

interface CarCardProps {
  car: CarListing;
  index: number;
  onViewDetails: (car: CarListing) => void;
}

export function CarCard({ car, index, onViewDetails }: CarCardProps) {
  const [favorited, setFavorited] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-ocid={`cars.item.${index}`}
      className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted">
        {car.imageUrl && !imgError ? (
          <img
            src={car.imageUrl}
            alt={car.title}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <CarPlaceholder brand={car.brand} />
        )}
        <button
          type="button"
          data-ocid={`cars.favorite.${index}`}
          onClick={() => setFavorited((f) => !f)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition-colors"
        >
          <Heart
            className="h-4 w-4"
            style={{
              color: favorited ? "oklch(0.65 0.22 25)" : "oklch(0.55 0.02 220)",
            }}
            fill={favorited ? "oklch(0.65 0.22 25)" : "none"}
          />
        </button>
        <Badge
          className="absolute top-3 left-3 text-xs font-medium text-white"
          style={{ background: "oklch(0.22 0.05 228)" }}
        >
          {car.bodyType}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-sm text-card-foreground truncate mb-1">
          {car.title}
        </h3>
        <p
          className="font-bold text-base mb-3"
          style={{ color: "oklch(0.72 0.17 60)" }}
        >
          {formatPrice(car.price)}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Gauge className="h-3 w-3" />
            {Number(car.mileage).toLocaleString("en-IN")} km
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Fuel className="h-3 w-3" />
            {car.fuelType}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {Number(car.year)}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {car.city}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            data-ocid={`cars.view.${index}`}
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            onClick={() => onViewDetails(car)}
          >
            View Details
          </Button>
          <Button
            data-ocid={`cars.contact.${index}`}
            size="sm"
            className="flex-1 text-xs text-white"
            style={{ background: "oklch(0.72 0.17 60)" }}
            onClick={() => onViewDetails(car)}
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
