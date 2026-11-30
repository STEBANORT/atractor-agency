import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { PhoneCall, MessageSquare, Check, ArrowRight, Bot, User } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const statusColor: Record<string, string> = {
  Agendado: "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
  Prospecto: "text-[#00C8FF] bg-[#00C8FF]/10 border-[#00C8FF]/30",
  Prioritario: "text-red-400 bg-red-950/40 border-red-500/30",
  Respondido: "text-[#C7D2DD] bg-white/5 border-white/10",
  Pendiente: "text-yellow-400 bg-yellow-950/40 border-yellow-500/30",
  Booked: "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
  Priority: "text-red-400 bg-red-950/40 border-red-500/30",
  Answered: "text-[#C7D2DD] bg-white/5 border-white/10",
  Pending: "text-yellow-400 bg-yellow-950/40 border-yellow-500/30",
};

export function TwoSolutions() {
  const { t } = useLanguage();
  const [chatStep, setChatStep] = useState(0);
  const chatMessages = t.twoSolutions.chat.dialogue;

  return (
    <section className="py-24 bg-[#05070B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
            {t.twoSolutions.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white mb-6">
            {t.twoSolutions.title1} <br />
            <span className="text-[#00C8FF]">{t.twoSolutions.title2}</span>
          </h2>
          <p className="text-base text-[#A5B4C3] leading-relaxed">{t.twoSolutions.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ATRACTOR VOICE */}
          <div className="rounded-3xl bg-[#080d16] border border-[#00C8FF]/30 p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#00C8FF]/15 border border-[#00C8FF]/40 flex items-center justify-center">
                <PhoneCall className="w-6 h-6 text-[#00C8FF]" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#00C8FF] block">
                  {t.twoSolutions.voice.name}
                </span>
                <h3 className="text-lg font-display uppercase text-white leading-tight">
                  {t.twoSolutions.voice.headline}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#A5B4C3] mb-6 leading-relaxed">
              {t.twoSolutions.voice.desc}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {t.twoSolutions.voice.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#C7D2DD]">
                  <Check className="w-3.5 h-3.5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* Calls panel */}
            <div className="rounded-2xl bg-[#05070B] border border-white/10 p-5 mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C8FF]">
                  {t.twoSolutions.voice.panelTitle}
                </span>
                <span className="text-[10px] text-[#A5B4C3] bg-white/5 px-2 py-0.5 rounded-full">
                  {t.twoSolutions.voice.panelTag}
                </span>
              </div>
              <div className="space-y-2">
                {t.twoSolutions.voice.calls.map((call, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 text-xs py-2 border-b border-white/5 last:border-0 animate-in fade-in slide-in-from-left-2 duration-300"
                    style={{ animationDelay: `${i * 120}ms` }}
                  >
                    <span className="font-mono text-[#A5B4C3] shrink-0 w-12">{call.time}</span>
                    <span className="text-[#C7D2DD] grow truncate">{call.subject}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                        statusColor[call.status] ?? "text-[#C7D2DD] bg-white/5 border-white/10"
                      }`}
                    >
                      {call.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/agentes-de-voz-ia"
              className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(0,200,255,0.3)]"
            >
              {t.twoSolutions.voice.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* ATRACTOR CHAT */}
          <div className="rounded-3xl bg-[#080d16] border border-[#00C8FF]/30 p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#00C8FF]/15 border border-[#00C8FF]/40 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-[#00C8FF]" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#00C8FF] block">
                  {t.twoSolutions.chat.name}
                </span>
                <h3 className="text-lg font-display uppercase text-white leading-tight">
                  {t.twoSolutions.chat.headline}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#A5B4C3] mb-6 leading-relaxed">
              {t.twoSolutions.chat.desc}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {t.twoSolutions.chat.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#C7D2DD]">
                  <Check className="w-3.5 h-3.5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* Chat demo */}
            <div className="rounded-2xl bg-[#05070B] border border-white/10 p-5 mb-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className="text-xs font-bold uppercase text-white tracking-wider">
                  {t.twoSolutions.chat.company}
                </span>
                <button
                  onClick={() =>
                    setChatStep((prev) => (prev < chatMessages.length - 1 ? prev + 1 : 0))
                  }
                  className="text-[11px] font-semibold text-[#00C8FF] hover:underline flex items-center gap-1"
                >
                  {chatStep < chatMessages.length - 1 ? "→" : "↻"}
                </button>
              </div>
              <div className="space-y-3 min-h-[180px]">
                {chatMessages.slice(0, chatStep + 1).map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.speaker === "client" ? "justify-end" : "justify-start"} animate-in fade-in duration-200`}
                  >
                    <div className="flex items-end gap-2 max-w-[85%]">
                      {msg.speaker === "agent" && (
                        <div className="w-6 h-6 rounded-full bg-[#00C8FF]/20 border border-[#00C8FF]/50 flex items-center justify-center shrink-0">
                          <Bot className="w-3.5 h-3.5 text-[#00C8FF]" />
                        </div>
                      )}
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          msg.speaker === "client"
                            ? "bg-[#00C8FF] text-[#05070B] font-medium rounded-br-xs"
                            : "bg-[#101B2A] text-[#C7D2DD] border border-[#00C8FF]/20 rounded-bl-xs"
                        }`}
                      >
                        {msg.text}
                      </div>
                      {msg.speaker === "client" && (
                        <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                          <User className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/chatbots-inteligencia-artificial"
              className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(0,200,255,0.3)]"
            >
              {t.twoSolutions.chat.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
