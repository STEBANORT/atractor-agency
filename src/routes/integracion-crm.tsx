import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { Database, CheckCircle2, ArrowRight, Workflow, LineChart, FileText } from "lucide-react";

export const Route = createFileRoute("/integracion-crm")({
  head: () => ({
    meta: [
      { title: "Integración CRM y Gestión de Datos de IA | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Conecta tus agentes inteligentes de voz y chat directamente con tu CRM y plataforma comercial.",
      },
      { property: "og:title", content: "Integración CRM con IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Sincronización de llamadas, conversaciones, transcripciones y estados comerciales en tiempo real.",
      },
    ],
  }),
  component: IntegracionCrmPage,
});

function IntegracionCrmPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <Database className="w-3.5 h-3.5" />
            CENTRALIZACIÓN DE DATOS B2B
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            INTEGRACIÓN CRM: <span className="text-[#00C8FF]">HISTORIAL, MÉTRICAS</span> Y CONTROL
            TOTAL
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-8">
            Toda interacción registrada por los agentes de IA se sincroniza con tu sistema
            comercial. Datos limpios, transcripciones completas y estados de oportunidad
            actualizados sin trabajo manual.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
            >
              <span>Consultar Compatibilidad de CRM</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Workflow className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Trazabilidad Completa
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Consulta el origen de cada llamada o conversación y el motivo exacto por el que se
              contactó el cliente.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <FileText className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Resúmenes Estructurados
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              La IA sintetiza la llamada o chat en notas clave para que el equipo comercial
              comprenda el contexto en 5 segundos.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <LineChart className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Reportes de Conversión
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Visualiza cuántas conversaciones se tradujeron en reuniones agendadas y oportunidades
              comerciales ganadas.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
