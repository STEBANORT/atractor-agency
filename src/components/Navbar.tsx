import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, PhoneCall, Sparkles, Globe } from "lucide-react";
import { useLanguage, type Lang } from "@/lib/i18n";

export const LOGO_URL =
  "/logo.webp";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.solutions, path: "/soluciones" },
    { name: t.nav.howItWorks, path: "/#como-funciona" },
    { name: t.nav.industries, path: "/industrias" },
    { name: t.nav.about, path: "/nosotros" },
    { name: t.nav.faq, path: "/#faq" },
    { name: t.nav.contact, path: "/contacto" },
  ];

  const LangToggle = ({ compact = false }: { compact?: boolean }) => (
    <div
      className={`flex items-center rounded-lg bg-[#101B2A] border border-[#00C8FF]/30 overflow-hidden ${
        compact ? "w-full" : ""
      }`}
      role="group"
      aria-label={t.langToggle.label}
    >
      {(["en", "es"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            lang === l ? "bg-[#00C8FF] text-[#05070B]" : "text-[#A5B4C3] hover:text-[#00C8FF]"
          }`}
          aria-pressed={lang === l}
        >
          {l === "en" && <Globe className="w-3.5 h-3.5" />}
          <span>{t.langToggle[l]}</span>
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#05070B]/85 backdrop-blur-md border-b border-[#00C8FF]/20 shadow-[0_4px_30px_rgba(0,200,255,0.06)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 shrink-0 group">
            <img
              src={LOGO_URL}
              alt="ATRACTOR.AGENCY Logo"
              className="h-24 sm:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-sm font-medium">
            {navLinks.map((link) => {
              const isHash = link.path.includes("#");
              return isHash ? (
                <a
                  key={link.name}
                  href={link.path}
                  className="px-3 py-2 text-[#A5B4C3] hover:text-[#00C8FF] hover:bg-[#101B2A]/60 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  activeProps={{ className: "text-[#00C8FF] font-semibold bg-[#101B2A]" }}
                  inactiveProps={{
                    className: "text-[#A5B4C3] hover:text-[#00C8FF] hover:bg-[#101B2A]/60",
                  }}
                  className="px-3 py-2 rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button + Language toggle */}
          <div className="hidden lg:flex items-center space-x-3">
            <LangToggle />
            <Link
              to="/contacto"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#05070B] transition-all duration-300 rounded-lg overflow-hidden group shadow-[0_0_20px_rgba(0,200,255,0.35)] hover:shadow-[0_0_28px_rgba(0,200,255,0.6)]"
            >
              <span className="absolute inset-0 bg-linear-to-r from-[#00C8FF] via-[#7ae6ff] to-[#00C8FF] transition-all duration-300 group-hover:brightness-110" />
              <span className="relative flex items-center gap-1.5 font-bold tracking-wide">
                <Sparkles className="w-4 h-4 text-[#05070B]" />
                {t.nav.cta}
              </span>
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-lg text-[#A5B4C3] hover:text-white hover:bg-[#101B2A] focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6 text-[#00C8FF]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#05070B]/95 backdrop-blur-xl border-b border-[#00C8FF]/20 px-4 pt-4 pb-6 space-y-3 shadow-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isHash = link.path.includes("#");
              return isHash ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 rounded-md text-base font-medium text-[#A5B4C3] hover:text-[#00C8FF] hover:bg-[#101B2A]"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 rounded-md text-base font-medium text-[#A5B4C3] hover:text-[#00C8FF] hover:bg-[#101B2A]"
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#101B2A] space-y-3">
            <LangToggle compact />
            <Link
              to="/contacto"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#00C8FF] text-[#05070B] font-bold text-center tracking-wide shadow-[0_0_20px_rgba(0,200,255,0.4)]"
            >
              <Sparkles className="w-4 h-4" />
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
