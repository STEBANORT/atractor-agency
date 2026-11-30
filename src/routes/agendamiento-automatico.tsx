import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { Calendar, CheckCircle2, ArrowRight, Clock, ShieldCheck, BellRing } from "lucide-react";

export const Route = createFileRoute("/agendamiento-automatico")({
  head: () => ({
    meta: [
      { title: "Agendamiento Automático con Inteligencia Artificial | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Coordinación automática de citas y reuniones corporativas en tiempo real integrada a calendarios.",
      },
      { property: "og:title", content: "Agendamiento Automático con IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Permite que la IA consulte disponibilidad y reserve reuniones sin fricción ni doble reserva.",
      },
    ],
  }),
  component: AgendamientoPage,
});

function AgendamientoPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <Calendar className="w-3.5 h-3.5" />
            CALENDARIOS Y GESTIÓN DE HORAS
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            AGENDAMIENTO INTELIGENTE: <span className="text-[#00C8FF]">DISPONIBILIDAD REAL</span> Y
            SIN CONFLICTOS
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-8">
            Se acabaron los correos de ida y vuelta para coordinar una hora. El agente de IA valida
            tu calendario en tiempo real, reserva el bloque ideal y envía confirmación instantánea.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
            >
              <span>Implementar Agendamiento con IA</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Clock className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Cero Citas Duplicadas
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Validación en milisegundos contra los calendarios de tus profesionales para evitar
              solapamientos o reservas erróneas.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <BellRing className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Recordatorios Automáticos
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Disminuye drásticamente las inasistencias con notificaciones y recordatorios previos
              por canales compatibles.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <ShieldCheck className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Reglas Personalizadas
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Configura tiempos de preparación entre citas, horarios de atención diferenciados por
              sucursal y límites diarios.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
