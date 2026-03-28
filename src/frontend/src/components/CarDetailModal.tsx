import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Calendar, Car, Fuel, Gauge, Mail, MapPin, Phone } from "lucide-react";
import type { CarListing } from "../backend.d";

function formatPrice(price: bigint): string {
  const num = Number(price);
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakhs`;
  }
  return `₹${num.toLocaleString("en-IN")}`;
}

interface CarDetailModalProps {
  car: CarListing | null;
  open: boolean;
  onClose: () => void;
}

export function CarDetailModal({ car, open, onClose }: CarDetailModalProps) {
  if (!car) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="car_detail.modal"
        className="max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            {car.title}
          </DialogTitle>
        </DialogHeader>

        {/* Image */}
        <div className="h-56 rounded-lg overflow-hidden bg-muted">
          {car.imageUrl ? (
            <img
              src={car.imageUrl}
              alt={car.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.22 0.05 228), oklch(0.40 0.10 250))",
              }}
            >
              <Car className="h-16 w-16 text-white/30" />
            </div>
          )}
        </div>

        {/* Price & Badge */}
        <div className="flex items-center justify-between">
          <p
            className="text-2xl font-bold"
            style={{ color: "oklch(0.72 0.17 60)" }}
          >
            {formatPrice(car.price)}
          </p>
          <div className="flex gap-2">
            <Badge
              style={{ background: "oklch(0.22 0.05 228)", color: "white" }}
            >
              {car.brand}
            </Badge>
            <Badge variant="outline">{car.bodyType}</Badge>
          </div>
        </div>

        {/* Specs grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Calendar, label: "Year", value: String(Number(car.year)) },
            {
              icon: Gauge,
              label: "Mileage",
              value: `${Number(car.mileage).toLocaleString("en-IN")} km`,
            },
            { icon: Fuel, label: "Fuel", value: car.fuelType },
            { icon: MapPin, label: "City", value: car.city },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-background rounded-lg p-3 text-center"
            >
              <Icon className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-semibold text-foreground">{value}</p>
            </div>
          ))}
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="font-semibold text-foreground mb-2">Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {car.description}
          </p>
        </div>

        <Separator />

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">
            Contact TA Motors
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              data-ocid="car_detail.phone.button"
              variant="outline"
              className="flex-1 gap-2"
              onClick={() => window.open("tel:+917086345323")}
            >
              <Phone className="h-4 w-4" />
              +91 70863 45323
            </Button>
            <Button
              data-ocid="car_detail.email.button"
              className="flex-1 gap-2 text-white"
              style={{ background: "oklch(0.72 0.17 60)" }}
              onClick={() => window.open("mailto:tamotors@gmail.com")}
            >
              <Mail className="h-4 w-4" />
              tamotors@gmail.com
            </Button>
          </div>
        </div>

        <Button
          data-ocid="car_detail.close.button"
          variant="ghost"
          onClick={onClose}
          className="w-full mt-2"
        >
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
}
