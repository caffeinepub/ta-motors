import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { AboutUs } from "./components/AboutUs";
import { AdminPanel } from "./components/AdminPanel";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InventoryPage } from "./components/InventoryPage";

type Page = "home" | "inventory" | "about" | "admin";

interface SearchState {
  brand: string;
  city: string;
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [search, setSearch] = useState<SearchState>({ brand: "", city: "" });

  function handleSearch(brand: string, city: string) {
    setSearch({ brand, city });
    setPage("inventory");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header activePage={page} onNavigate={(p) => setPage(p as Page)} />

      <div className="flex-1">
        {page === "home" && (
          <>
            <Hero onSearch={handleSearch} />
            <InventoryPage />
          </>
        )}
        {page === "inventory" && (
          <InventoryPage searchBrand={search.brand} searchCity={search.city} />
        )}
        {page === "about" && <AboutUs />}
        {page === "admin" && <AdminPanel />}
      </div>

      <Footer />
      <Toaster richColors />
    </div>
  );
}
