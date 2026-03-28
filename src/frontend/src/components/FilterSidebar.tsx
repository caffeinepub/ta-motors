import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";

const BRANDS = [
  "Maruti Suzuki",
  "Tata",
  "Mahindra",
  "Hyundai",
  "Honda",
  "Toyota",
];
const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric"];
const BODY_TYPES = ["Hatchback", "Sedan", "SUV", "MUV"];

export interface Filters {
  brands: string[];
  priceRange: [number, number];
  fuelTypes: string[];
  bodyTypes: string[];
  yearRange: [number, number];
}

interface FilterSidebarProps {
  filters: Filters;
  onFiltersChange: (f: Filters) => void;
}

export function FilterSidebar({
  filters,
  onFiltersChange,
}: FilterSidebarProps) {
  function toggleBrand(brand: string) {
    const brands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onFiltersChange({ ...filters, brands });
  }

  function toggleFuel(fuel: string) {
    const fuelTypes = filters.fuelTypes.includes(fuel)
      ? filters.fuelTypes.filter((f) => f !== fuel)
      : [...filters.fuelTypes, fuel];
    onFiltersChange({ ...filters, fuelTypes });
  }

  function toggleBodyType(body: string) {
    const bodyTypes = filters.bodyTypes.includes(body)
      ? filters.bodyTypes.filter((b) => b !== body)
      : [...filters.bodyTypes, body];
    onFiltersChange({ ...filters, bodyTypes });
  }

  function clearAll() {
    onFiltersChange({
      brands: [],
      priceRange: [0, 5000000],
      fuelTypes: [],
      bodyTypes: [],
      yearRange: [2015, 2024],
    });
  }

  return (
    <aside className="bg-card rounded-xl shadow-card p-5 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: "oklch(0.22 0.05 228)" }}
        >
          Filter Your Search
        </h2>
        <button
          type="button"
          data-ocid="filter.clear.button"
          onClick={clearAll}
          className="text-xs font-medium"
          style={{ color: "oklch(0.72 0.17 60)" }}
        >
          Clear All
        </button>
      </div>

      {/* Brand */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-foreground mb-3">Brand</p>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                data-ocid="filter.brand.checkbox"
                checked={filters.brands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <Label
                htmlFor={`brand-${brand}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="mb-5" />

      {/* Price Range */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-foreground mb-1">
          Price Range
        </p>
        <div className="flex justify-between text-xs text-muted-foreground mb-3">
          <span>\u20b9{(filters.priceRange[0] / 100000).toFixed(1)}L</span>
          <span>\u20b9{(filters.priceRange[1] / 100000).toFixed(1)}L</span>
        </div>
        <Slider
          data-ocid="filter.price.input"
          min={0}
          max={5000000}
          step={50000}
          value={filters.priceRange}
          onValueChange={(val) =>
            onFiltersChange({ ...filters, priceRange: val as [number, number] })
          }
          className="[&_[role=slider]]:border-orange-accent"
        />
      </div>

      <Separator className="mb-5" />

      {/* Fuel Type */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-foreground mb-3">Fuel Type</p>
        <div className="space-y-2">
          {FUEL_TYPES.map((fuel) => (
            <div key={fuel} className="flex items-center gap-2">
              <Checkbox
                id={`fuel-${fuel}`}
                data-ocid="filter.fuel.checkbox"
                checked={filters.fuelTypes.includes(fuel)}
                onCheckedChange={() => toggleFuel(fuel)}
              />
              <Label
                htmlFor={`fuel-${fuel}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {fuel}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="mb-5" />

      {/* Body Type */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-foreground mb-3">Body Type</p>
        <div className="space-y-2">
          {BODY_TYPES.map((body) => (
            <div key={body} className="flex items-center gap-2">
              <Checkbox
                id={`body-${body}`}
                data-ocid="filter.body.checkbox"
                checked={filters.bodyTypes.includes(body)}
                onCheckedChange={() => toggleBodyType(body)}
              />
              <Label
                htmlFor={`body-${body}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {body}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="mb-5" />

      {/* Year Range */}
      <div className="mb-2">
        <p className="text-sm font-semibold text-foreground mb-1">Year Range</p>
        <div className="flex justify-between text-xs text-muted-foreground mb-3">
          <span>{filters.yearRange[0]}</span>
          <span>{filters.yearRange[1]}</span>
        </div>
        <Slider
          data-ocid="filter.year.input"
          min={2010}
          max={2024}
          step={1}
          value={filters.yearRange}
          onValueChange={(val) =>
            onFiltersChange({ ...filters, yearRange: val as [number, number] })
          }
          className="[&_[role=slider]]:border-orange-accent"
        />
      </div>
    </aside>
  );
}
