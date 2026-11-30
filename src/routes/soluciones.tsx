import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import {
  PhoneCall,
  MessageSquare,
  Calendar,
  RefreshCw,
  Database,
  Building2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/soluciones")({
  head: () => ({
    meta: [
      { title: "Soluciones de Inteligencia Artificial para Empresas | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Agentes de voz con IA, chatbots web inteligentes, agendamiento automático e integraciones CRM para empresas.",
      },
      { property: "og:title", content: "Soluciones de IA Empresarial | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Una nueva forma de atender, conectar y convertir consultas en oportunidades reales.",
      },
    ],
  }),
  component: SolucionesPage,
});

const solucionesList = [
  {
    icon: PhoneCall,
    title: "Agentes de Voz con IA",
    slug: "/agentes-de-voz-ia",
    desc: "Atención telefónica automatizada, conversaciones fluidas con pronunciación natural, calificación y agendamiento 24/7.",
    items: [
      "Atención telefónica 24/7",
      "Conversaciones fluidas y naturales",
      "Calificación de prospectos en llamada",
      "Escalamiento a ejecutivos cuando aplique",
    ],
  },
  {
    icon: MessageSquare,
    title: "Chatbots Inteligentes para Sitios Web",
    slug: "/chatbots-inteligencia-artificial",
    desc: "Respuestas instantáneas en tu sitio web, orientación de catálogo, captura de leads calificados y reservas directas.",
    items: [
      "Respuesta sin tiempos de espera",
      "Captura estructurada de datos",
      "Atención multiconsulta simultánea",
      "Conexión con CRM y correo",
    ],
  },
  {
    icon: Calendar,
    title: "Agendamiento Inteligente",
    slug: "/agendamiento-automatico",
    desc: "Coordinación de reuniones o citas según disponibilidad real, confirmaciones y recordatorios para evitar inasistencias.",
    items: [
      "Conexión a calendarios",
      "Prevención de citas duplicadas",
      "Recordatorios automáticos por SMS/WhatsApp",
      "Reprogramaciones automáticas",
    ],
  },
  {
    icon: RefreshCw,
    title: "Automatización de Seguimiento",
    slug: "/automatizacion-de-atencion",
    desc: "Reactiva conversaciones pendientes, contacta a prospectos fríos y asegura que ningún contacto quede sin respuesta.",
    items: [
      "Respuesta inmediata a nuevos leads",
      "Secuencias de reactivación",
      "Flujos según estado comercial",
      "Mayor tasa de conversión",
    ],
  },
  {
    icon: Database,
    title: "Integración CRM",
    slug: "/integracion-crm",
    desc: "Centraliza cada interacción, transcripción y resultado en tu base de datos o CRM para total control de gestión comercial.",
    items: [
      "Historial completo de llamadas y chats",
      "Clasificación automática de oportunidades",
      "Métricas y paneles de conversión",
      "Sincronización bidireccional",
    ],
  },
  {
    icon: Building2,
    title: "Soluciones Empresariales a Medida",
    slug: "/contacto",
    desc: "Arquitecturas de automatización escalables para empresas con múltiples sucursales, departamentos o integraciones API privadas.",
    items: [
      "Enrutamiento multi-sucursal",
      "Agentes por departamento",
      "Entrenamiento con bases de conocimiento privadas",
      "Acuerdos de nivel de servicio corporativos",
    ],
  },
];

function SolucionesPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
            CATÁLOGO DE SOLUCIONES ATRACTOR
          </span>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white">
            UNA NUEVA FORMA DE <span className="text-[#00C8FF]">ATENDER, CONECTAR Y CONVERTIR</span>
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed">
            Diseñamos e implementamos agentes de inteligencia artificial que trabajan integrados a
            tu operación para que tu empresa nunca pierda una oportunidad comercial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solucionesList.map((sol, index) => {
            const Icon = sol.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl bg-[#101B2A]/70 border border-[#00C8FF]/20 p-8 flex flex-col justify-between hover:border-[#00C8FF]/60 hover:bg-[#101B2A] transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-[#05070B] border border-[#00C8FF]/30 flex items-center justify-center text-[#00C8FF] mb-6 group-hover:scale-110 group-hover:border-[#00C8FF] transition-all">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl font-display uppercase tracking-wide text-white mb-3">
                    {sol.title}
                  </h2>
                  <p className="text-sm text-[#A5B4C3] leading-relaxed mb-6">{sol.desc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {sol.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-[#C7D2DD]">
                        <CheckCircle2 className="w-4 h-4 text-[#00C8FF] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={sol.slug}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-semibold uppercase tracking-wider text-[#00C8FF] group-hover:text-white transition-colors"
                >
                  <span>Conocer más y especificaciones</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-20 rounded-3xl bg-linear-to-r from-[#101B2A] via-[#0b1420] to-[#101B2A] border border-[#00C8FF]/30 p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-[0_0_40px_rgba(0,200,255,0.1)]">
          <h3 className="text-2xl sm:text-4xl font-display uppercase tracking-wider text-white mb-4">
            ¿NO ESTÁS SEGURO DE CUÁL SOLUCIÓN REQUIERE TU EMPRESA?
          </h3>
          <p className="text-sm sm:text-base text-[#A5B4C3] max-w-2xl mx-auto mb-8 leading-relaxed">
            Coordinamos una sesión de diagnóstico sin costo para evaluar tus puntos de fricción,
            volumen de consultas y diseñar una propuesta técnica a tu medida.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
          >
            <span>Solicitar Diagnóstico Sin Costo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
