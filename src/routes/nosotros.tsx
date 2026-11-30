import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { Shield, Sparkles, Target, Users, ArrowRight, BrainCircuit, Rocket } from "lucide-react";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Sobre ATRACTOR.AGENCY | Ingeniería de Agentes IA" },
      {
        name: "description",
        content:
          "Conoce a ATRACTOR.AGENCY: equipo enfocado en convertir conversaciones comerciales en acciones tangibles mediante IA.",
      },
      { property: "og:title", content: "Nosotros | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "No implementamos solo chatbots. Diseñamos experiencias inteligentes para empresas.",
      },
    ],
  }),
  component: NosotrosPage,
});

function NosotrosPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <BrainCircuit className="w-3.5 h-3.5" />
            IDENTIDAD Y PROPÓSITO
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            NO IMPLEMENTAMOS SOLO CHATBOTS.{" "}
            <span className="text-[#00C8FF]">DISEÑAMOS EXPERIENCIAS INTELIGENTES</span>
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-6">
            En <strong>ATRACTOR.AGENCY</strong> creemos que cada llamada, mensaje o visita digital
            representa una oportunidad valiosa. Nuestra misión es dotar a las empresas de sistemas
            de IA autónomos que respondan, orienten, califiquen y agenden con precisión y calidez.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Target className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Enfoque en Conversión B2B
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              La tecnología debe tener un impacto comercial directo: captar prospectos que de otro
              modo se habrían perdido fuera de horario.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Shield className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Rigor y Confiabilidad
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Configuramos límites estrictos para que el agente proporcione únicamente información
              contrastada y autorizada por la empresa.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Rocket className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Optimización Continua
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Analizamos las conversaciones reales para afinar respuestas, detectar objeciones y
              aumentar la tasa de agendamiento mes a mes.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-[#101B2A]/40 border border-white/10 p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl font-display uppercase tracking-wide text-white">
            "CADA CONVERSACIÓN ES UNA OPORTUNIDAD. NUESTRA IA LA CONVIERTE EN ACCIÓN."
          </h2>
          <p className="text-sm text-[#A5B4C3] leading-relaxed">
            Hablemos hoy sobre cómo un agente inteligente puede respaldar las operaciones
            comerciales de tu empresa.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all"
          >
            <span>Conversar con Nosotros</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
