import { AlertOctagon, Users2, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-[#080d16] border-y border-[#101B2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-red-400 text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
            {t.problem.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
            {t.problem.title1} <span className="text-[#00C8FF]">{t.problem.title2}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-[#05070B] border border-white/10 hover:border-red-500/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display uppercase tracking-wide text-white mb-3">
              {t.problem.card1Title}
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">{t.problem.card1Text}</p>
          </div>

          <div className="p-8 rounded-2xl bg-[#05070B] border border-white/10 hover:border-red-500/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display uppercase tracking-wide text-white mb-3">
              {t.problem.card2Title}
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">{t.problem.card2Text}</p>
          </div>

          <div className="p-8 rounded-2xl bg-[#05070B] border border-white/10 hover:border-red-500/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
              <Users2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display uppercase tracking-wide text-white mb-3">
              {t.problem.card3Title}
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">{t.problem.card3Text}</p>
          </div>
        </div>

        <div className="mt-16 text-center max-w-4xl mx-auto">
          <p className="text-xl sm:text-2xl font-display uppercase text-white tracking-wide leading-tight">
            {t.problem.closing}
          </p>
        </div>
      </div>
    </section>
  );
}
