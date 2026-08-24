import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Apartments", to: "/apartments" },
  { label: "Services", to: "/services" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur border-b border-line shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          <Link to="/" className="shrink-0 leading-none">
            <span
              className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
                scrolled ? "text-charcoal" : "text-cream"
              }`}
            >
              COMFORT
            </span>
            <span className="block text-[10px] uppercase tracking-[0.4em] text-gold">
              Apartment
            </span>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-8 text-[13px] font-medium uppercase tracking-wide">
            {navLinks.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 transition-colors ${
                    active
                      ? "text-gold"
                      : scrolled
                      ? "text-charcoal/80 hover:text-gold"
                      : "text-cream/90 hover:text-gold-soft"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <Link
            to="/contact"
            className={`hidden lg:inline-block shrink-0 rounded-full border px-6 py-2.5 text-[13px] font-semibold uppercase tracking-wide transition-colors duration-300 ${
              scrolled
                ? "border-gold text-gold hover:bg-gold hover:text-cream"
                : "border-cream/60 text-cream hover:bg-cream hover:text-charcoal"
            }`}
          >
            Book Now
          </Link>

          <button
            className="lg:hidden inline-flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={`block h-px w-6 transition-transform ${scrolled ? "bg-charcoal" : "bg-cream"} ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-px w-6 transition-opacity ${scrolled ? "bg-charcoal" : "bg-cream"} ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 transition-transform ${scrolled ? "bg-charcoal" : "bg-cream"} ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        <nav
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 bg-cream ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pb-6 flex flex-col gap-4 text-sm font-medium uppercase tracking-wide border-t border-line pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={pathname === link.to ? "text-gold" : "text-charcoal/80"}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-block w-fit rounded-full border border-gold px-6 py-2.5 text-[13px] font-semibold text-gold"
            >
              Book Now
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
