import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const year = new Date().getFullYear();

const SOCIAL_LINKS = [
  { icon: SiFacebook, label: "Facebook" },
  { icon: SiInstagram, label: "Instagram" },
  { icon: SiX, label: "X" },
  { icon: SiYoutube, label: "YouTube" },
];

export function Footer() {
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer style={{ background: "oklch(0.22 0.05 228)" }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand block */}
          <div>
            <p className="font-bold text-xl mb-1">
              <span style={{ color: "oklch(0.72 0.17 60)" }}>TA</span>
              <span className="text-white"> Motors</span>
            </p>
            <p
              className="text-sm mb-4"
              style={{ color: "oklch(0.80 0.03 215)" }}
            >
              Drive Your Dream
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 mt-0.5"
                  style={{ color: "oklch(0.72 0.17 60)" }}
                />
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.03 215)" }}
                >
                  Silchar, Assam
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4"
                  style={{ color: "oklch(0.72 0.17 60)" }}
                />
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.03 215)" }}
                >
                  +91 70863 45323
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4"
                  style={{ color: "oklch(0.72 0.17 60)" }}
                />
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.03 215)" }}
                >
                  tamotors@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2">
              {[
                "Hatchbacks",
                "Sedans",
                "SUVs",
                "MUVs",
                "Petrol Cars",
                "Diesel Cars",
              ].map((cat) => (
                <li key={cat}>
                  <span
                    className="text-sm cursor-pointer hover:text-white transition-colors"
                    style={{ color: "oklch(0.80 0.03 215)" }}
                  >
                    {cat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-white mb-4">Help</h3>
            <ul className="space-y-2">
              {[
                "How it Works",
                "Sell Your Car",
                "Car Inspection",
                "EMI Calculator",
                "FAQs",
                "Contact Us",
              ].map((link) => (
                <li key={link}>
                  <span
                    className="text-sm cursor-pointer hover:text-white transition-colors"
                    style={{ color: "oklch(0.80 0.03 215)" }}
                  >
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-white mb-4">Social Media</h3>
            <div className="flex gap-3 mb-4">
              {SOCIAL_LINKS.map(({ icon: Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                  style={{ background: "oklch(0.30 0.05 228)" }}
                >
                  <Icon className="h-4 w-4 text-white" />
                </button>
              ))}
            </div>
            <p className="text-xs" style={{ color: "oklch(0.80 0.03 215)" }}>
              Follow us for latest deals and new arrivals.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t py-4 text-center"
        style={{
          borderColor: "oklch(0.30 0.05 228)",
          background: "oklch(0.18 0.04 228)",
        }}
      >
        <p className="text-xs" style={{ color: "oklch(0.70 0.02 215)" }}>
          \u00a9 {year} TA Motors. All rights reserved. \u00b7{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Built with \u2764\ufe0f using caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
