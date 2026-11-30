import { useState, useEffect } from "react";
import { Phone, PhoneCall, Bot, Check, Volume2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function InteractiveDemo() {
  const { t } = useLanguage();

  // Call demo state
  const [callActive, setCallActive] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  const dialogue = t.callDemo.dialogue;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (callActive) {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
      setCurrentLine(0);
    }
    return () => clearInterval(interval);
  }, [callActive]);

  useEffect(() => {
    let stepTimer: ReturnType<typeof setTimeout>;
    if (callActive && currentLine < dialogue.length - 1) {
      stepTimer = setTimeout(() => {
        setCurrentLine((prev) => prev + 1);
      }, 3600);
    }
    return () => clearTimeout(stepTimer);
  }, [callActive, currentLine, dialogue.length]);

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const finished = callActive && currentLine >= dialogue.length - 1;

  return (
    <div className="rounded-3xl bg-[#080d16] border border-[#00C8FF]/30 p-6 sm:p-10 shadow-[0_0_50px_rgba(0,200,255,0.08)] relative overflow-hidden backdrop-blur-xl">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#00C8FF]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#101B2A] rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div>
          <span className="text-[#00C8FF] text-xs font-semibold tracking-wider uppercase block mb-1">
            {t.callDemo.badge}
          </span>
          <h3 className="text-xl sm:text-2xl font-display uppercase tracking-wide text-white">
            {t.callDemo.title1} <span className="text-[#00C8FF]">{t.callDemo.title2}</span>
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] text-[#A5B4C3] bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          {t.callDemo.simulationTag}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Phone HUD */}
        <div className="lg:col-span-5 rounded-2xl bg-[#05070B] border border-[#00C8FF]/40 p-6 flex flex-col items-center text-center shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[10px] text-[#00C8FF]">
            <span
              className={`w-2 h-2 rounded-full ${callActive ? "bg-emerald-400 animate-ping" : "bg-yellow-400"}`}
            />
            <span>{callActive ? t.callDemo.status : t.callDemo.simulationTag}</span>
          </div>

          <div className="w-20 h-20 rounded-full bg-[#101B2A] border-2 border-[#00C8FF] flex items-center justify-center my-6 relative shadow-[0_0_25px_rgba(0,200,255,0.3)]">
            <Bot className="w-9 h-9 text-[#00C8FF]" />
            {callActive && (
              <div className="absolute -inset-2 rounded-full border border-[#00C8FF]/50 animate-ping pointer-events-none" />
            )}
          </div>

          <h4 className="text-base text-white uppercase font-display tracking-wider">
            {t.callDemo.company}
          </h4>
          <p className="text-xs text-[#A5B4C3] mt-1 mb-2">{t.callDemo.status}</p>
          <p className="text-lg font-mono text-[#00C8FF] mb-4">{t.callDemo.time}</p>

          {/* Audio Wave */}
          <div className="flex items-center justify-center gap-1.5 h-12 my-2 w-full max-w-[200px]">
            {[40, 75, 100, 60, 90, 45, 80, 65, 95, 50, 70].map((height, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  callActive ? "bg-[#00C8FF]" : "bg-white/20"
                }`}
                style={{
                  height: callActive
                    ? `${Math.max(15, (height * (Math.sin(callTimer + i) + 1.2)) / 2)}%`
                    : "15%",
                }}
              />
            ))}
          </div>

          <div className="text-xs font-mono text-[#00C8FF] my-2">{formatSeconds(callTimer)}</div>

          <div className="mt-4 w-full">
            {!callActive ? (
              <button
                onClick={() => setCallActive(true)}
                className="w-full py-3 px-4 rounded-xl bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,200,255,0.4)] transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{t.callDemo.simulationTag}</span>
              </button>
            ) : (
              <button
                onClick={() => setCallActive(false)}
                className="w-full py-3 px-4 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 rotate-135" />
                <span>{t.callDemo.simulationTag}</span>
              </button>
            )}
          </div>
        </div>

        {/* Transcript */}
        <div className="lg:col-span-7 flex flex-col justify-between h-[420px] rounded-2xl bg-[#05070B]/80 border border-white/10 p-6 overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#00C8FF]" />
              {t.callDemo.company}
            </span>
            <span className="text-[11px] text-[#A5B4C3]/70 italic">{t.callDemo.simulationTag}</span>
          </div>

          <div className="grow overflow-y-auto space-y-3.5 py-4 pr-2">
            {!callActive ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-[#A5B4C3] space-y-2">
                <PhoneCall className="w-8 h-8 text-[#00C8FF]/40 mb-1" />
                <p className="text-sm font-medium text-white">{t.callDemo.status}</p>
                <p className="text-xs max-w-sm">{t.callDemo.time}</p>
              </div>
            ) : (
              dialogue.slice(0, currentLine + 1).map((item, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 text-xs leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                    item.speaker === "agent" ? "text-[#C7D2DD]" : "text-white font-medium"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {item.speaker === "agent" ? (
                      <div className="w-6 h-6 rounded-full bg-[#00C8FF]/20 border border-[#00C8FF]/50 flex items-center justify-center text-[#00C8FF] text-[10px] font-bold">
                        IA
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white text-[10px] font-bold">
                        CL
                      </div>
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-xl max-w-[85%] ${
                      item.speaker === "agent"
                        ? "bg-[#101B2A] border border-[#00C8FF]/20"
                        : "bg-[#00C8FF]/15 border border-[#00C8FF]/30 text-white"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider block text-[#00C8FF] mb-1">
                      {item.speaker === "agent" ? "ATRACTOR IA" : t.callDemo.company}
                    </span>
                    {item.text}
                  </div>
                </div>
              ))
            )}
          </div>

          {finished && (
            <div className="pt-3 border-t border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between text-xs text-emerald-400 bg-emerald-950/20 px-3 py-2 rounded-lg">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Check className="w-4 h-4" />
                  {t.callDemo.finalStatus}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-wrap gap-2">
                {t.callDemo.details.map((d, i) => (
                  <span
                    key={i}
                    className="text-[10px] text-[#C7D2DD] bg-[#101B2A] border border-[#00C8FF]/20 px-2.5 py-1 rounded-full"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
