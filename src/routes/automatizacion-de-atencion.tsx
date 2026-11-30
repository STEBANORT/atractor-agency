import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { RefreshCw, CheckCircle2, ArrowRight, Zap, Flame, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/automatizacion-de-atencion")({
  head: () => ({
    meta: [
      { title: "Automatización de Seguimiento y Atención Comercial | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Flujos de reactivación y seguimiento comercial inteligente con IA. Ninguna oportunidad queda olvidada.",
      },
      {
        property: "og:title",
        content: "Automatización de Seguimiento Comercial | ATRACTOR.AGENCY",
      },
      {
        property: "og:description",
        content:
          "Aumenta la tasa de cierre con secuencias automatizadas y oportunas para prospectos calificados.",
      },
    ],
  }),
  component: AutomatizacionPage,
});

function AutomatizacionPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <RefreshCw className="w-3.5 h-3.5" />
            SEGUIMIENTO Y REACTIVACIÓN B2B
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            AUTOMATIZACIÓN DE SEGUIMIENTO:{" "}
            <span className="text-[#00C8FF]">NINGUNA OPORTUNIDAD</span> EN EL OLVIDO
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-8">
            Más del 60% de los prospectos interesados se pierden por falta de seguimiento a tiempo.
            Implementamos flujos con IA que retoman contactos y maximizan el retorno comercial.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
            >
              <span>Consultar Flujos de Seguimiento</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Zap className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Respuesta en Caliente
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Contacto inicial inmediato cuando un prospecto solicita información en tu web o redes
              sociales.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <RotateCcw className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Reactivación Inteligente
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Preguntas de reactivación contextualizadas para prospectos que pausaron su decisión de
              compra.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Flame className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Derivación al Ejecutivo
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Cuando el prospecto vuelve a mostrar alto interés de compra, se alerta al equipo
              humano con el historial completo.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
