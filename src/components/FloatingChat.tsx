import { useState, useEffect } from "react";
import { MessageSquare, X, Send, Bot, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([]);
  const [input, setInput] = useState("");
  const { t } = useLanguage();

  // Seed greeting whenever the language changes.
  useEffect(() => {
    setMessages([{ sender: "bot", text: t.floatingChat.greeting }]);
  }, [t.floatingChat.greeting]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");

    setTimeout(() => {
      let botResponse = t.floatingChat.responses.default;

      const lower = userText.toLowerCase();
      const priceWords = ["precio", "costo", "plan", "price", "cost", "quote", "cotiza"];
      const voiceWords = ["voz", "telefono", "llamada", "phone", "call", "voice"];
      const scheduleWords = ["agenda", "cita", "hora", "schedule", "appointment", "booking"];

      if (priceWords.some((w) => lower.includes(w))) {
        botResponse = t.floatingChat.responses.price;
      } else if (voiceWords.some((w) => lower.includes(w))) {
        botResponse = t.floatingChat.responses.voice;
      } else if (scheduleWords.some((w) => lower.includes(w))) {
        botResponse = t.floatingChat.responses.schedule;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#101B2A] border border-[#00C8FF]/50 text-white shadow-[0_0_25px_rgba(0,200,255,0.4)] hover:shadow-[0_0_35px_rgba(0,200,255,0.7)] transition-all duration-300 hover:scale-105"
        >
          <div className="relative">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C8FF] absolute -top-0.5 -right-0.5 animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C8FF] absolute -top-0.5 -right-0.5" />
            <Bot className="w-5 h-5 text-[#00C8FF]" />
          </div>
          <span className="text-xs font-semibold tracking-wide text-white">
            {t.floatingChat.button}
          </span>
        </button>
      )}

      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[500px] rounded-2xl bg-[#05070B] border border-[#00C8FF]/40 shadow-[0_10px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="p-4 bg-[#101B2A] border-b border-[#00C8FF]/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#00C8FF]/20 border border-[#00C8FF]/50 flex items-center justify-center text-[#00C8FF]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs text-white tracking-wider uppercase">
                  {t.floatingChat.title}
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-[#00C8FF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] animate-pulse" />
                  <span>{t.floatingChat.status}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#A5B4C3] hover:text-white p-1 rounded-md"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="grow overflow-y-auto p-4 space-y-3 text-xs">
            <div className="p-2 rounded bg-[#101B2A]/50 border border-white/5 text-[11px] text-[#A5B4C3] text-center">
              {t.floatingChat.disclaimer}
            </div>

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] p-3 rounded-xl leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#00C8FF] text-[#05070B] font-medium"
                      : "bg-[#101B2A] text-[#C7D2DD] border border-white/10"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom input */}
          <div className="p-3 bg-[#101B2A]/80 border-t border-white/10 space-y-2">
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.floatingChat.placeholder}
                className="grow px-3 py-2 rounded-lg bg-[#05070B] border border-white/10 text-white text-xs placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF]"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#00C8FF] text-[#05070B] hover:bg-[#7ae6ff] transition-colors"
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex justify-between items-center text-[10px] text-[#A5B4C3]">
              <span>{t.floatingChat.quotePrompt}</span>
              <Link
                to="/contacto"
                onClick={() => setIsOpen(false)}
                className="text-[#00C8FF] hover:underline flex items-center gap-0.5"
              >
                <span>{t.floatingChat.quoteLink}</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
