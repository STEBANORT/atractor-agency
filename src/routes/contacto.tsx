import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { FloatingChat } from "@/components/FloatingChat";
import { Sparkles, Shield, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto & Diagnóstico IA | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Solicita una demostración o diagnóstico gratuito para implementar agentes de inteligencia artificial en tu empresa.",
      },
      { property: "og:title", content: "Contacto & Diagnóstico IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Descubre cómo un agente de inteligencia artificial puede transformar la atención de tu empresa.",
      },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101B2A] border border-[#00C8FF]/30 text-[#00C8FF] text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            DIAGNÓSTICO ESTRATÉGICO B2B
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white">
            TU PRÓXIMO CLIENTE PODRÍA ESTAR{" "}
            <span className="text-[#00C8FF]">ESCRIBIENDO AHORA</span>
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed">
            Descubre cómo un agente de inteligencia artificial puede transformar la atención y los
            procesos comerciales de tu empresa sin sobrecargar a tu equipo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-2xl bg-[#101B2A]/60 border border-[#00C8FF]/20 space-y-6">
              <h3 className="text-xl font-display uppercase text-white tracking-wide">
                ¿Qué evaluaremos en tu diagnóstico?
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#A5B4C3]">
                    <strong className="text-white">Canales y puntos de contacto:</strong> Análisis
                    de tus canales actuales de llamadas telefónicas, WhatsApp y sitio web.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#A5B4C3]">
                    <strong className="text-white">Volumen y tiempos de respuesta:</strong>{" "}
                    Detección de fugas comerciales fuera de horario o por saturación de ejecutivos.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00C8FF] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#A5B4C3]">
                    <strong className="text-white">Flujos de agendamiento y CRM:</strong>{" "}
                    Factibilidad técnica de integración con tus calendarios y sistemas de gestión.
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#101B2A]/40 border border-white/5 space-y-4">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#00C8FF]" />
                <h4 className="font-semibold text-white text-sm">Privacidad y Confidencialidad</h4>
              </div>
              <p className="text-xs text-[#A5B4C3] leading-relaxed">
                Toda la información corporativa compartida será tratada bajo estrictas políticas de
                confidencialidad comercial y no será cedida a terceros.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
