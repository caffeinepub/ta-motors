import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const BRANDS = [
  "All Brands",
  "Maruti Suzuki",
  "Tata",
  "Mahindra",
  "Hyundai",
  "Honda",
  "Toyota",
];

const CITIES = [
  "All Cities",
  // Metro & Major Cities
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Surat",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Pimpri-Chinchwad",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Kalyan-Dombivli",
  "Vasai-Virar",
  "Varanasi",
  "Srinagar",
  "Aurangabad",
  "Dhanbad",
  "Amritsar",
  "Navi Mumbai",
  "Allahabad",
  "Ranchi",
  "Howrah",
  "Coimbatore",
  "Jabalpur",
  "Gwalior",
  "Vijayawada",
  "Jodhpur",
  "Madurai",
  "Raipur",
  "Kota",
  "Chandigarh",
  "Guwahati",
  "Solapur",
  "Hubli-Dharwad",
  "Bareilly",
  "Moradabad",
  "Mysore",
  "Tiruchirappalli",
  "Tiruppur",
  "Gurgaon",
  "Aligarh",
  "Jalandhar",
  "Bhubaneswar",
  "Salem",
  "Mira-Bhayandar",
  "Warangal",
  "Guntur",
  "Bhiwandi",
  "Saharanpur",
  "Gorakhpur",
  "Bikaner",
  "Amravati",
  "Noida",
  "Jamshedpur",
  "Bhilai",
  "Cuttack",
  "Firozabad",
  "Kochi",
  "Dehradun",
  "Durgapur",
  "Asansol",
  "Nanded",
  "Kolhapur",
  "Ajmer",
  "Gulbarga",
  "Jamnagar",
  "Ujjain",
  "Siliguri",
  "Erode",
  "Mangalore",
  "Belgaum",
  "Ambattur",
  "Tirunelveli",
  "Malegaon",
  "Gaya",
  "Udaipur",
  "Silchar",
  "Dibrugarh",
  "Jammu",
  "Shimla",
  "Gangtok",
  "Imphal",
  "Aizawl",
  "Kohima",
  "Agartala",
  "Itanagar",
  "Panaji",
  "Shillong",
  "Thiruvananthapuram",
  "Thrissur",
  "Kozhikode",
];

interface HeroProps {
  onSearch: (brand: string, city: string) => void;
}

export function Hero({ onSearch }: HeroProps) {
  const [brand, setBrand] = useState("");
  const [city, setCity] = useState("");

  return (
    <section
      className="relative w-full min-h-[520px] flex items-center overflow-hidden"
      style={{
        background: "oklch(0.22 0.05 228)",
      }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-family-car.dim_1920x900.jpg"
          alt="Family with car"
          className="w-full h-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.15 0.05 228 / 0.95) 40%, oklch(0.15 0.05 228 / 0.5) 100%)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.72 0.17 60)" }}
          >
            Trusted Second-Hand Cars
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Find Your Perfect
            <br />
            Second-Hand Car
          </h1>
          <p
            className="text-base mb-8"
            style={{ color: "oklch(0.80 0.03 215)" }}
          >
            Explore hundreds of certified pre-owned Indian brand cars.
            Transparent pricing, verified history, and trusted dealers across
            India.
          </p>

          {/* Search form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-4 flex flex-col sm:flex-row gap-3 shadow-2xl"
          >
            <Select onValueChange={setBrand}>
              <SelectTrigger
                data-ocid="hero.brand.select"
                className="flex-1 border-border text-foreground"
              >
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent>
                {BRANDS.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={setCity}>
              <SelectTrigger
                data-ocid="hero.city.select"
                className="flex-1 border-border text-foreground"
              >
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent className="max-h-64 overflow-y-auto">
                {CITIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              data-ocid="hero.find_cars.button"
              onClick={() => onSearch(brand, city)}
              className="px-6 text-white font-semibold"
              style={{ background: "oklch(0.72 0.17 60)" }}
            >
              <Search className="h-4 w-4 mr-2" />
              Find Cars
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
