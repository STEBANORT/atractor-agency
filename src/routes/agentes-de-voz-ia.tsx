import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import {
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Shield,
  Mic,
  Headphones,
  Clock,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/agentes-de-voz-ia")({
  head: () => ({
    meta: [
      { title: "Agentes de Voz con IA para Empresas | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Atención telefónica automatizada, llamadas naturales 24/7, calificación de prospectos y agendamiento sin esperas.",
      },
      { property: "og:title", content: "Agentes de Voz con IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content: "Atención telefónica inteligente y humana con IA para empresas en Chile.",
      },
    ],
  }),
  component: AgentesVozPage,
});

function AgentesVozPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <Mic className="w-3.5 h-3.5" />
            TELEFONÍA INTELIGENTE B2B
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            AGENTES DE VOZ CON IA: <span className="text-[#00C8FF]">ATENCIÓN TELEFÓNICA 24/7</span>{" "}
            SIN LÍMITES
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-8">
            Responde cada llamada entrante al primer timbrado con un tono cálido, pronunciación
            impecable y capacidad de resolver dudas, calificar el interés y coordinar citas de
            inmediato.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
            >
              <span>Solicitar Demostración de Voz</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Headphones className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Cero Llamadas Perdidas
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Atiende simultáneamente múltiples llamadas sin colas de espera, incluso los fines de
              semana o fuera de horario de oficina.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Sparkles className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Conversación y Matices
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Comprende interrupciones, acentos, términos chilenos y preguntas complejas
              respondiendo con naturalidad y precisión técnica.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Clock className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Agendamiento en Tiempo Real
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Consulta disponibilidad del calendario durante la misma llamada y confirma citas
              notificando por SMS o WhatsApp al instante.
            </p>
          </div>
        </div>

        {/* Use Cases */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#101B2A]/40 border border-white/10 space-y-8">
          <h2 className="text-2xl sm:text-4xl font-display uppercase tracking-wide text-white">
            CASOS DE USO EMPRESARIAL
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="text-base text-[#00C8FF] uppercase">
                1. Recepcionista de Alto Tráfico
              </h4>
              <p className="text-sm text-[#A5B4C3]">
                Filtra, atiende y deriva consultas recurrentes liberando tiempo de la recepción
                principal.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-base text-[#00C8FF] uppercase">
                2. Confirmación de Citas y Horas
              </h4>
              <p className="text-sm text-[#A5B4C3]">
                Llamadas automatizadas salientes para validar asistencia y gestionar cancelaciones o
                reagendamientos.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-base text-[#00C8FF] uppercase">
                3. Calificación de Prospectos Entrantes
              </h4>
              <p className="text-sm text-[#A5B4C3]">
                Preguntas clave sobre presupuesto, necesidad y tiempos antes de transferir al
                ejecutivo de cuentas.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-base text-[#00C8FF] uppercase">
                4. Soporte Técnico de Primer Nivel
              </h4>
              <p className="text-sm text-[#A5B4C3]">
                Resolución de incidencias comunes y creación automática de tickets de servicio en tu
                plataforma.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
