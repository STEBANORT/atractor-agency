import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ArrowRight, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function IndustrySelector() {
  const { t } = useLanguage();
  const industries = t.industriesHome.industries;
  const [active, setActive] = useState(0);
  const current = industries[active] ?? industries[0];
  if (!current) return null;

  return (
    <section className="py-24 bg-[#080d16] border-y border-[#101B2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
            {t.industriesHome.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
            {t.industriesHome.title1}{" "}
            <span className="text-[#00C8FF]">{t.industriesHome.title2}</span>
          </h2>
          <p className="text-base text-[#A5B4C3] leading-relaxed">{t.industriesHome.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Selector */}
          <div className="lg:col-span-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A5B4C3] block mb-4">
              {t.industriesHome.selectorTitle}
            </span>
            <div className="flex flex-col gap-2">
              {industries.map((ind, i) => (
                <button
                  key={ind.key}
                  onClick={() => setActive(i)}
                  className={`text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    active === i
                      ? "bg-[#00C8FF]/10 border-[#00C8FF]/50 text-white"
                      : "bg-[#05070B] border-white/10 text-[#A5B4C3] hover:border-[#00C8FF]/30 hover:text-white"
                  }`}
                >
                  <span className="text-sm font-semibold">{ind.name}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      active === i ? "text-[#00C8FF]" : "text-[#A5B4C3]/50"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Conversation preview */}
          <div className="lg:col-span-8 rounded-2xl bg-[#05070B] border border-[#00C8FF]/30 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-[#00C8FF]" />
              <h3 className="text-lg font-display uppercase text-white">{current.name}</h3>
            </div>

            {/* Scenario bubble */}
            <div className="flex justify-end mb-6">
              <div className="max-w-[80%] p-3.5 rounded-2xl bg-[#00C8FF] text-[#05070B] font-medium text-sm rounded-br-xs">
                {current.scenario}
              </div>
            </div>

            {/* Agent actions */}
            <div className="space-y-2.5">
              {current.actions.map((action, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-[#C7D2DD] animate-in fade-in slide-in-from-left-2 duration-300"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-[#00C8FF]/15 border border-[#00C8FF]/40 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#00C8FF]" />
                  </div>
                  <span>{action}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link
                to="/industrias"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#00C8FF] hover:underline uppercase tracking-wider"
              >
                {t.industriesGrid.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
