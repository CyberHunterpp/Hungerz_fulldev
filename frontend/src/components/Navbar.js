import { useState, useEffect } from "react";
import { navLinks } from "../data/mock";
import { Menu, X, Phone } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger slide-down after mount
    const t = setTimeout(() => setLoaded(true), 100);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        loaded ? "nav-slide-down" : "opacity-0 -translate-y-full"
      } ${
        scrolled
          ? "bg-[#1A0E08]/95 backdrop-blur-xl shadow-2xl shadow-amber-900/20 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection("#home")}>
            <h1 className="font-brand text-2xl sm:text-3xl font-extrabold tracking-tight">
              <span className="text-amber-400">HUNGER</span>
              <span className="text-red-500">'Z</span>
            </h1>
            <p className="text-[10px] sm:text-xs text-amber-200/60 tracking-[0.2em] -mt-1 font-medium">
              BEGINNING OF JOY
            </p>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 text-sm font-medium text-amber-100/80 hover:text-amber-300 transition-colors duration-300 relative group"
                style={{ animationDelay: `${0.1 + i * 0.07}s` }}
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-amber-400 group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </button>
            ))}
          </div>

          {/* Order Now Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:9736727000"
              className="flex items-center gap-2 text-amber-200/70 hover:text-amber-300 transition-colors duration-300 text-sm"
            >
              <Phone size={14} />
              <span className="font-medium">97367-27000</span>
            </a>
            <a
              href="https://wa.me/919736727000?text=Hi%20I%20want%20to%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn btn-glow bg-amber-500 hover:bg-amber-400 text-[#1A0E08] px-5 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-amber-500/30"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-amber-200 p-2 hover:bg-amber-900/30 rounded-lg transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#1A0E08]/98 backdrop-blur-xl border-t border-amber-900/30 px-4 py-4 space-y-1">
          {navLinks.map((link, i) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="block w-full text-left px-4 py-3 text-amber-100/80 hover:text-amber-300 hover:bg-amber-900/20 rounded-lg transition-all duration-300 font-medium"
              style={{
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "translateX(0)" : "translateX(-20px)",
                transition: `opacity 0.3s ease ${i * 0.06}s, transform 0.3s ease ${i * 0.06}s`,
              }}
            >
              {link.name}
            </button>
          ))}
          <a
            href="https://wa.me/919736727000?text=Hi%20I%20want%20to%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-amber-500 hover:bg-amber-400 text-[#1A0E08] px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 mt-3"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
};
