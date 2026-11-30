import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import {
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Zap,
  Target,
  Users2,
  Database,
} from "lucide-react";

export const Route = createFileRoute("/chatbots-inteligencia-artificial")({
  head: () => ({
    meta: [
      { title: "Chatbots con Inteligencia Artificial para Empresas | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Chatbots inteligentes para sitios web corporativos. Respuestas inmediatas, calificación de prospectos y agendamiento 24/7.",
      },
      { property: "og:title", content: "Chatbots Inteligentes para Empresas | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Convierte visitas a tu sitio web en oportunidades comerciales y citas coordinadas con IA.",
      },
    ],
  }),
  component: ChatbotsPage,
});

function ChatbotsPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <MessageSquare className="w-3.5 h-3.5" />
            CONVERSIÓN DIGITAL B2B
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white leading-tight">
            CHATBOTS INTELIGENTES PARA WEB:{" "}
            <span className="text-[#00C8FF]">RESPUESTA INMEDIATA</span> Y CONVERSIÓN
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed mb-8">
            Mucho más que un menú de opciones rígido: un asistente conversacional capaz de
            interpretar preguntas libres, orientar sobre tus servicios y captar datos comerciales de
            cada visitante.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
            >
              <span>Solicitar Demostración de Chatbot</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Zap className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Velocidad de Respuesta
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              El 78% de los prospectos compra con el proveedor que responde primero. El agente
              contesta en menos de 2 segundos.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Target className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Calificación Estructurada
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Filtra clientes por necesidad real, tamaño de proyecto, ubicación o presupuesto antes
              de generar la reunión.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-4">
            <Database className="w-8 h-8 text-[#00C8FF]" />
            <h3 className="text-xl font-display uppercase tracking-wide text-white">
              Sincronización Directa
            </h3>
            <p className="text-sm text-[#A5B4C3] leading-relaxed">
              Cada dato de contacto se envía de forma estructurada a tu CRM o al correo del
              ejecutivo comercial asignado.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
