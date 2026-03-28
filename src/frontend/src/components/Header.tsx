import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LogOut, Menu, Shield, User } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", page: "home" },
    { label: "Inventory", page: "inventory" },
    { label: "About Us", page: "about" },
    ...(isAdmin ? [{ label: "Admin Panel", page: "admin" }] : []),
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ background: "oklch(0.22 0.05 228)" }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo + Branding */}
        <button
          type="button"
          data-ocid="header.link"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="/assets/generated/ta-motors-logo-transparent.dim_300x300.png"
            alt="TA Motors Logo"
            className="h-10 w-10 object-contain rounded-md"
            style={{ filter: "drop-shadow(0 0 6px oklch(0.72 0.17 60 / 0.6))" }}
          />
          <div className="flex flex-col leading-none">
            <span className="font-bold text-xl">
              <span style={{ color: "oklch(0.72 0.17 60)" }}>TA</span>
              <span className="text-white"> Motors</span>
            </span>
            <span className="text-xs" style={{ color: "oklch(0.80 0.03 215)" }}>
              Drive Your Dream
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.page}
              data-ocid={`nav.${link.page}.link`}
              onClick={() => onNavigate(link.page)}
              className={`text-sm font-medium transition-colors ${
                activePage === link.page
                  ? "text-orange-accent"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {identity ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Button
                  size="sm"
                  variant="ghost"
                  data-ocid="header.admin.button"
                  onClick={() => onNavigate("admin")}
                  className="text-white hover:text-orange-accent hidden md:flex"
                >
                  <Shield className="h-4 w-4 mr-1" />
                  Admin
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                data-ocid="header.logout.button"
                onClick={clear}
                className="border-white/30 text-white hover:bg-white/10 hidden md:flex"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.72 0.17 60)" }}
              >
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          ) : (
            <Button
              size="sm"
              data-ocid="header.login.button"
              onClick={login}
              disabled={isLoggingIn}
              className="hidden md:flex text-white"
              style={{ background: "oklch(0.72 0.17 60)", border: "none" }}
            >
              <User className="h-4 w-4 mr-1" />
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>
          )}

          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white"
                data-ocid="header.menu.button"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64 bg-navy">
              <div className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.page}
                    onClick={() => {
                      onNavigate(link.page);
                      setMobileOpen(false);
                    }}
                    className={`text-left text-base font-medium py-2 transition-colors ${
                      activePage === link.page
                        ? "text-orange-accent"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <div className="border-t border-white/10 pt-4">
                  {identity ? (
                    <Button
                      onClick={clear}
                      variant="outline"
                      className="w-full border-white/30 text-white"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  ) : (
                    <Button
                      onClick={login}
                      disabled={isLoggingIn}
                      className="w-full text-white"
                      style={{ background: "oklch(0.72 0.17 60)" }}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
