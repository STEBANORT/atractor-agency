import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { BookOpen, Calendar, ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & Recursos de Inteligencia Artificial | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Artículos y análisis estratégicos sobre agentes de IA, automatización telefónica y conversión para empresas.",
      },
      { property: "og:title", content: "Blog & Recursos IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content: "Estrategias de IA comercial para empresas y directores comerciales.",
      },
    ],
  }),
  component: BlogPage,
});

const articles = [
  {
    title: "Por qué las llamadas fuera de horario son la principal fuga comercial de las empresas",
    tag: "Estrategia B2B",
    date: "Noviembre 2026",
    desc: "Análisis sobre el impacto de no contestar llamadas telefónicas al primer intento y cómo los agentes de voz con IA solucionan la cobertura nocturna y de fines de semana.",
  },
  {
    title:
      "Diferencias técnicas y comerciales entre un chatbot clásico y un agente conversacional de IA",
    tag: "Tecnología IA",
    date: "Noviembre 2026",
    desc: "Por qué los árboles de decisión rígidos frustran al cliente y cómo los modelos modernos comprenden intención y contexto para agendar citas.",
  },
  {
    title:
      "Cómo reducir el ausentismo a citas médicas y reuniones comerciales con agendamiento inteligente",
    tag: "Operaciones",
    date: "Octubre 2026",
    desc: "El impacto de los recordatorios automatizados bidireccionales y la reprogramación inmediata en la optimización de agendas profesionales.",
  },
];

function BlogPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            CENTRO DE CONOCIMIENTO Y ESTRATEGIA
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white">
            BLOG & RECURSOS <span className="text-[#00C8FF]">DE IA EMPRESARIAL</span>
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed">
            Publicaciones orientadas a directores de operaciones, gerentes comerciales y dueños de
            negocio interesados en automatización inteligente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art, idx) => (
            <article
              key={idx}
              className="rounded-2xl bg-[#101B2A]/70 border border-[#00C8FF]/20 p-8 flex flex-col justify-between hover:border-[#00C8FF]/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#00C8FF] font-semibold mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#00C8FF]/10 border border-[#00C8FF]/20">
                    {art.tag}
                  </span>
                  <span className="text-[#A5B4C3]">{art.date}</span>
                </div>
                <h2 className="text-xl font-display uppercase text-white mb-3 leading-snug">
                  {art.title}
                </h2>
                <p className="text-sm text-[#A5B4C3] leading-relaxed mb-6">{art.desc}</p>
              </div>

              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00C8FF] hover:text-white pt-4 border-t border-white/10 transition-colors"
              >
                <span>Leer artículo y casos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
