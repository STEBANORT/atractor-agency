import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { LOGO_URL } from "./Navbar";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#05070B] border-t border-[#101B2A] relative overflow-hidden text-[#A5B4C3]">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#00C8FF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#101B2A]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={LOGO_URL}
                alt="ATRACTOR.AGENCY Logo"
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#A5B4C3] max-w-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="pt-2 text-xs text-[#C7D2DD] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C8FF] animate-pulse" />
              {t.footer.status}
            </div>
          </div>

          {/* Soluciones */}
          <div>
            <h4 className="text-[#C7D2DD] text-sm font-semibold tracking-wider uppercase mb-4">
              {t.footer.colSolutions}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: t.solucionesPage.solutions[0]?.title, to: "/agentes-de-voz-ia" },
                {
                  label: t.solucionesPage.solutions[1]?.title,
                  to: "/chatbots-inteligencia-artificial",
                },
                { label: t.solucionesPage.solutions[2]?.title, to: "/agendamiento-automatico" },
                { label: t.solucionesPage.solutions[3]?.title, to: "/automatizacion-de-atencion" },
                { label: t.solucionesPage.solutions[4]?.title, to: "/integracion-crm" },
              ].map(
                (item) =>
                  item.label && (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="hover:text-[#00C8FF] transition-colors flex items-center gap-1 group"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ),
              )}
            </ul>
          </div>

          {/* Industrias */}
          <div>
            <h4 className="text-[#C7D2DD] text-sm font-semibold tracking-wider uppercase mb-4">
              {t.footer.colIndustries}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i1}
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i2}
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i3}
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i4}
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i5}
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.industries.i6}
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa & Legal */}
          <div>
            <h4 className="text-[#C7D2DD] text-sm font-semibold tracking-wider uppercase mb-4">
              {t.footer.colCompany}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/nosotros" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.company.about}
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.company.diagnosis}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.company.blog}
                </Link>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#00C8FF] transition-colors">
                  {t.footer.company.faq}
                </a>
              </li>
              <li className="pt-2 text-xs text-[#A5B4C3]/70">{t.footer.company.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A5B4C3]/70 gap-4">
          <p>{t.footer.copyright.replace("{year}", String(currentYear))}</p>
          <div className="flex items-center space-x-6">
            <span className="text-[#C7D2DD]/80">{t.footer.proposal}</span>
            <span>•</span>
            <span className="hover:text-[#00C8FF] cursor-pointer">{t.footer.privacy}</span>
            <span>•</span>
            <span className="hover:text-[#00C8FF] cursor-pointer">{t.footer.terms}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
