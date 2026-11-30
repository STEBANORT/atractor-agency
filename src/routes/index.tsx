import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { ProblemSection } from "@/components/ProblemSection";
import { FaqSection } from "@/components/FaqSection";
import { TwoSolutions } from "@/components/TwoSolutions";
import { IndustrySelector } from "@/components/IndustrySelector";
import EtchedAccretion from "@/components/ui/etched-accretion";
import { useLanguage } from "@/lib/i18n";
import {
  PhoneCall,
  MessageSquare,
  Calendar,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  Infinity as InfinityIcon,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ATRACTOR.AGENCY | AI Voice Agents & Receptionists for Enterprises" },
      {
        name: "description",
        content:
          "AI agents that answer calls and website chats 24/7, qualify prospects and book appointments directly in your calendar. For service businesses in Chile and Latin America.",
      },
      { property: "og:title", content: "ATRACTOR.AGENCY | AI Voice Agents & Receptionists" },
      {
        property: "og:description",
        content:
          "Every call answered. Every opportunity captured — even at 2 AM. AI agents for phone and web that never stop working.",
      },
    ],
  }),
  component: IndexPage,
});

const INDICATOR_ICONS = [Clock, Sparkles, Calendar];
const GRID_ICONS = [
  PhoneCall,
  MessageSquare,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  InfinityIcon,
  PhoneCall,
  MessageSquare,
  Calendar,
  Sparkles,
  CheckCircle2,
];

function IndexPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow">
        {/* HERO CINEMATOGRÁFICO */}
        <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-32 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <EtchedAccretion
              height="100%"
              interactive={false}
              aria-label="Visualization of an artificial intelligence core with a luminous accretion disk"
              params={{
                background: "#05070B",
                diskColor: "#00C8FF",
                streakColor: "#C7D2DD",
                glowColor: "#7ae6ff",
                cloudColor: "#A5B4C3",
                center: [0.5, 0.52],
                holeSize: 0.038,
                diskRadius: 1.0,
                inclination: 0.52,
                angle: 18,
                speed: 0.5,
                shear: 0.85,
                streakDensity: 120,
                crimson: 0.45,
                doppler: 0.28,
                flare: 0.8,
                lensing: 0.85,
                clouds: 0.6,
                cloudLines: 36,
                stars: 0.8,
                grain: 0.45,
                vignette: 0.58,
                exposure: 1.08,
              }}
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-b from-[#05070B]/75 via-[#05070B]/20 to-[#05070B] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#101B2A] border border-[#00C8FF]/40 text-[#00C8FF] text-xs font-semibold mb-8 shadow-[0_0_20px_rgba(0,200,255,0.2)]">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#00C8FF]" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display uppercase tracking-wider text-white mb-8 leading-[1.05]">
                {t.hero.title1} <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-[#00C8FF] to-white">
                  {t.hero.title2}
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[#A5B4C3] max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <Link
                  to="/contacto"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_30px_rgba(0,200,255,0.4)] hover:shadow-[0_0_40px_rgba(0,200,255,0.7)] hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.hero.ctaPrimary}</span>
                </Link>

                <a
                  href="#demo"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#101B2A] hover:bg-[#152336] border border-[#00C8FF]/30 text-white font-semibold text-sm tracking-wide transition-all"
                >
                  <span>{t.hero.ctaSecondary}</span>
                  <ArrowRight className="w-4 h-4 text-[#00C8FF]" />
                </a>
              </div>

              {/* Three benefits */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {[t.hero.benefit1, t.hero.benefit2, t.hero.benefit3].map((b, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-left p-4 rounded-xl bg-[#080d16]/60 border border-[#00C8FF]/20 backdrop-blur-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#C7D2DD] leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Principal: Llamada + Calendario */}
            <div className="mt-16 sm:mt-24 max-w-5xl mx-auto rounded-3xl bg-[#080d16]/90 border border-[#00C8FF]/40 p-4 sm:p-8 shadow-[0_0_80px_rgba(0,200,255,0.15)] relative backdrop-blur-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-[#05070B] border border-white/10 space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C8FF] flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                    {t.hero.card1Title}
                  </span>
                  <p className="text-xs text-[#C7D2DD]">{t.hero.card1Text}</p>
                  <div className="text-[10px] text-[#A5B4C3]/70 pt-2 border-t border-white/10 flex justify-between">
                    <span>{t.hero.card1Meta1}</span>
                    <span className="text-emerald-400">{t.hero.card1Meta2}</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#05070B] border border-white/10 space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C8FF] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.hero.card2Title}
                  </span>
                  <p className="text-xs text-[#C7D2DD]">{t.hero.card2Text}</p>
                  <div className="text-[10px] text-[#A5B4C3]/70 pt-2 border-t border-white/10 flex justify-between">
                    <span>{t.hero.card2Meta1}</span>
                    <span className="text-emerald-400">{t.hero.card2Meta2}</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#05070B] border border-white/10 space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C8FF] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {t.hero.card3Title}
                  </span>
                  <p className="text-xs text-[#C7D2DD]">{t.hero.card3Text}</p>
                  <div className="text-[10px] text-[#A5B4C3]/70 pt-2 border-t border-white/10 flex justify-between">
                    <span>{t.hero.card3Meta1}</span>
                    <span className="text-emerald-400">{t.hero.card3Meta2}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2 — EL PROBLEMA */}
        <ProblemSection />

        {/* SECCIÓN 3 — DEMOSTRACIÓN DE LLAMADA */}
        <section id="demo" className="py-24 bg-[#05070B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveDemo />
          </div>
        </section>

        {/* SECCIÓN 4 — INDICADORES OPERATIVOS */}
        <section className="py-20 bg-[#080d16] border-y border-[#101B2A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
                {t.indicators.badge}
              </span>
              <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white">
                {t.indicators.title1} <span className="text-[#00C8FF]">{t.indicators.title2}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.indicators.items.map((item, i) => {
                const Icon = INDICATOR_ICONS[i] ?? Sparkles;
                return (
                  <div
                    key={i}
                    className="p-8 rounded-2xl bg-[#05070B] border border-[#00C8FF]/20 text-center hover:border-[#00C8FF]/50 transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#00C8FF]/10 border border-[#00C8FF]/30 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-7 h-7 text-[#00C8FF]" />
                    </div>
                    <div className="text-4xl sm:text-5xl font-display text-white mb-2">
                      {item.value}
                    </div>
                    <h3 className="text-sm font-display uppercase tracking-wider text-[#00C8FF] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#A5B4C3] leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 5 — DOS SOLUCIONES PRINCIPALES */}
        <TwoSolutions />

        {/* SECCIÓN 6 — CÓMO FUNCIONA */}
        <section id="como-funciona" className="py-24 bg-[#080d16] border-y border-[#101B2A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
                {t.howItWorks.badge}
              </span>
              <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
                {t.howItWorks.title1} <span className="text-[#00C8FF]">{t.howItWorks.title2}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {t.howItWorks.steps.map((step, i) => (
                <div
                  key={i}
                  className="relative p-7 rounded-2xl bg-[#05070B] border border-[#00C8FF]/20"
                >
                  <span className="text-4xl font-display text-[#00C8FF]/40 mb-3 block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-display uppercase text-white mb-3">{step.title}</h3>
                  <p className="text-xs text-[#A5B4C3] leading-relaxed">{step.text}</p>
                  {i < t.howItWorks.steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-1/2 -right-5 w-6 h-6 text-[#00C8FF]/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 7 — SELECTOR INTERACTIVO POR INDUSTRIA */}
        <IndustrySelector />

        {/* SECCIÓN 8 — INDUSTRIAS GRID */}
        <section className="py-24 bg-[#05070B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
                {t.industriesGrid.badge}
              </span>
              <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
                {t.industriesGrid.title1}{" "}
                <span className="text-[#00C8FF]">{t.industriesGrid.title2}</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {t.industriesGrid.items.map((item, i) => {
                const Icon = GRID_ICONS[i % GRID_ICONS.length] ?? CheckCircle2;
                return (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#101B2A]/50 border border-[#00C8FF]/20 hover:border-[#00C8FF]/50 hover:bg-[#101B2A] transition-all flex items-center gap-3"
                  >
                    <Icon className="w-5 h-5 text-[#00C8FF] shrink-0" />
                    <span className="text-sm font-medium text-[#C7D2DD]">{item}</span>
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/industrias"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#101B2A] border border-[#00C8FF]/40 text-white font-bold text-xs uppercase tracking-wider hover:bg-[#00C8FF] hover:text-[#05070B] transition-all"
              >
                <span>{t.industriesGrid.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECCIÓN 9 — BENEFICIOS */}
        <section className="py-24 bg-[#080d16] border-y border-[#101B2A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
                {t.benefits.badge}
              </span>
              <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
                {t.benefits.title1} <span className="text-[#00C8FF]">{t.benefits.title2}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.benefits.items.map((benefit, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#05070B] border border-[#00C8FF]/20 flex items-start gap-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-white">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 10 — FAQ */}
        <FaqSection />

        {/* SECCIÓN 11 — CONTACTO FINAL */}
        <section className="py-24 bg-linear-to-b from-[#080d16] to-[#05070B] border-t border-[#101B2A]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="text-4xl sm:text-6xl font-display uppercase tracking-wider text-white">
              {t.contactBanner.title1}{" "}
              <span className="text-[#00C8FF]">{t.contactBanner.title2}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A5B4C3] max-w-2xl mx-auto leading-relaxed">
              {t.contactBanner.subtitle}
            </p>
            <div className="pt-4">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(0,200,255,0.4)] hover:shadow-[0_0_45px_rgba(0,200,255,0.7)] hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.contactBanner.cta}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
