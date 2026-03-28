import { Award, MapPin, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  { label: "Cars Sold", value: "5,000+" },
  { label: "Happy Customers", value: "4,800+" },
  { label: "Cities Covered", value: "7" },
  { label: "Years of Trust", value: "10+" },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Verified & Certified",
    description:
      "Every car undergoes a 150-point inspection by certified technicians before listing.",
  },
  {
    icon: Award,
    title: "Transparent Pricing",
    description:
      "No hidden charges. Fair market pricing based on actual condition and mileage.",
  },
  {
    icon: Users,
    title: "Trusted Dealers",
    description:
      "We work only with verified individual sellers and authorized dealers.",
  },
  {
    icon: MapPin,
    title: "Pan India Presence",
    description:
      "Serving customers in Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Pune, and Kolkata.",
  },
];

export function AboutUs() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero banner */}
      <section
        className="py-20 px-4 text-center"
        style={{ background: "oklch(0.22 0.05 228)" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            About TA Motors
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "oklch(0.80 0.03 215)" }}
          >
            India's most trusted second-hand car marketplace. We connect genuine
            buyers with verified sellers for a hassle-free experience.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p
                  className="text-3xl font-bold"
                  style={{ color: "oklch(0.72 0.17 60)" }}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                TA Motors was founded in 2014 in Mumbai with a simple mission:
                make buying and selling second-hand cars in India as transparent
                and trustworthy as possible. We started with just 50 listings
                and a small team of passionate car enthusiasts.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we're proud to be one of the leading platforms for
                certified pre-owned Indian brand vehicles, serving thousands of
                satisfied customers across 7 major cities.
              </p>
            </div>
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We specialize exclusively in Indian brands — Maruti Suzuki,
                Tata, Mahindra, Hyundai, Honda, and Toyota — because we believe
                in supporting the Indian automotive ecosystem while providing
                affordable mobility to every family.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every car on our platform is personally verified by our
                inspection team. We believe in zero surprises — what you see is
                exactly what you get.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-10">
            Why Choose TA Motors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl bg-background shadow-card"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(0.72 0.17 60 / 0.15)" }}
                >
                  <feature.icon
                    className="h-6 w-6"
                    style={{ color: "oklch(0.72 0.17 60)" }}
                  />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
