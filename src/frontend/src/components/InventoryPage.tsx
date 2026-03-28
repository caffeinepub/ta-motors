import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { CarListing } from "../backend.d";
import { SAMPLE_CARS } from "../data/sampleCars";
import { useAllListings } from "../hooks/useQueries";
import { CarCard } from "./CarCard";
import { CarDetailModal } from "./CarDetailModal";
import { FilterSidebar, type Filters } from "./FilterSidebar";

const ITEMS_PER_PAGE = 9;
const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];

const DEFAULT_FILTERS: Filters = {
  brands: [],
  priceRange: [0, 5000000],
  fuelTypes: [],
  bodyTypes: [],
  yearRange: [2010, 2024],
};

const IMAGE_OVERRIDES: Record<number, string> = {
  1: "/assets/generated/swift-dzire-2018.dim_800x500.jpg",
  2: "/assets/generated/tata-nexon-2020.dim_800x500.jpg",
  3: "/assets/generated/mahindra-xuv300-2019.dim_800x500.jpg",
  4: "/assets/generated/hyundai-i20-2017.dim_800x500.jpg",
  5: "/assets/generated/honda-city-2016.dim_800x500.jpg",
  6: "/assets/generated/toyota-innova-2019.dim_800x500.jpg",
};

function withImageOverrides(cars: CarListing[]): CarListing[] {
  return cars.map((car) => {
    const override = IMAGE_OVERRIDES[Number(car.id)];
    return override ? { ...car, imageUrl: override } : car;
  });
}

interface InventoryPageProps {
  searchBrand?: string;
  searchCity?: string;
}

export function InventoryPage({ searchBrand, searchCity }: InventoryPageProps) {
  const { data: backendCars, isLoading } = useAllListings();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
  const [page, setPage] = useState(1);

  const rawCars =
    backendCars && backendCars.length > 0 ? backendCars : SAMPLE_CARS;
  const allCars = withImageOverrides(rawCars);

  const filtered = useMemo(() => {
    let cars = allCars;
    if (searchBrand && searchBrand !== "All Brands") {
      cars = cars.filter((c) => c.brand === searchBrand);
    }
    if (searchCity && searchCity !== "All Cities") {
      cars = cars.filter((c) => c.city === searchCity);
    }
    if (filters.brands.length > 0) {
      cars = cars.filter((c) => filters.brands.includes(c.brand));
    }
    if (filters.fuelTypes.length > 0) {
      cars = cars.filter((c) => filters.fuelTypes.includes(c.fuelType));
    }
    if (filters.bodyTypes.length > 0) {
      cars = cars.filter((c) => filters.bodyTypes.includes(c.bodyType));
    }
    cars = cars.filter(
      (c) =>
        Number(c.price) >= filters.priceRange[0] &&
        Number(c.price) <= filters.priceRange[1],
    );
    cars = cars.filter(
      (c) =>
        Number(c.year) >= filters.yearRange[0] &&
        Number(c.year) <= filters.yearRange[1],
    );
    return cars;
  }, [allCars, filters, searchBrand, searchCity]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            Featured Car Listings
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} cars found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter sidebar */}
          <div className="w-full lg:w-64 shrink-0">
            <FilterSidebar
              filters={filters}
              onFiltersChange={(f) => {
                setFilters(f);
                setPage(1);
              }}
            />
          </div>

          {/* Listings grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {SKELETON_KEYS.map((k) => (
                  <Skeleton
                    key={k}
                    className="h-80 rounded-xl"
                    data-ocid="cars.loading_state"
                  />
                ))}
              </div>
            ) : paged.length === 0 ? (
              <div
                data-ocid="cars.empty_state"
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <Search className="h-12 w-12 text-muted-foreground/40 mb-4" />
                <p className="text-lg font-semibold text-foreground">
                  No cars found
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Try adjusting your filters
                </p>
              </div>
            ) : (
              <>
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08 } },
                  }}
                >
                  {paged.map((car, i) => (
                    <motion.div
                      key={String(car.id)}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0 },
                      }}
                    >
                      <CarCard
                        car={car}
                        index={i + 1}
                        onViewDetails={setSelectedCar}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <Button
                      data-ocid="cars.pagination_prev"
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (p) => (
                        <Button
                          key={p}
                          data-ocid={`cars.pagination.${p}.button`}
                          size="sm"
                          onClick={() => setPage(p)}
                          className={p === page ? "text-white" : ""}
                          style={
                            p === page
                              ? { background: "oklch(0.22 0.05 228)" }
                              : {}
                          }
                          variant={p === page ? "default" : "outline"}
                        >
                          {p}
                        </Button>
                      ),
                    )}
                    <Button
                      data-ocid="cars.pagination_next"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={page === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <CarDetailModal
        car={selectedCar}
        open={!!selectedCar}
        onClose={() => setSelectedCar(null)}
      />
    </main>
  );
}
