import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import {
  Building2,
  Stethoscope,
  Home,
  Car,
  Wrench,
  Truck,
  ShieldCheck,
  Briefcase,
  ShoppingBag,
  Store,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/industrias")({
  head: () => ({
    meta: [
      { title: "Industrias y Casos de Uso IA | ATRACTOR.AGENCY" },
      {
        name: "description",
        content:
          "Soluciones de agentes de inteligencia artificial adaptadas a clínicas, inmobiliarias, automotoras, transporte y servicios en Chile.",
      },
      { property: "og:title", content: "Industrias y Casos de Uso de IA | ATRACTOR.AGENCY" },
      {
        property: "og:description",
        content:
          "Inteligencia artificial adaptada a los requerimientos operacionales y comerciales de cada sector.",
      },
    ],
  }),
  component: IndustriasPage,
});

const industrias = [
  {
    icon: Stethoscope,
    name: "Clínicas Dentales & Centros Médicos",
    desc: "Atención y orientación inicial de pacientes, respuestas a dudas sobre tratamientos y coordinación de horas médicas en agenda.",
    note: "Orientación y agendamiento administrativo. No sustituye diagnóstico profesional ni evaluación clínica.",
  },
  {
    icon: Home,
    name: "Inmobiliarias & Corretaje",
    desc: "Atención de consultas sobre proyectos en venta o arriendo, captura de presupuestos, financiamiento y coordinación de visitas piloto.",
    note: "Filtro preliminar de interesados y sincronización con ejecutivos de sala de ventas.",
  },
  {
    icon: Car,
    name: "Automotoras & Concesionarias",
    desc: "Información de stock, agendamiento de test drives, cotización inicial y derivación inmediata a asesores comerciales.",
    note: "Atención instantánea a leads que consultan por modelos o servicio técnico automotriz.",
  },
  {
    icon: Wrench,
    name: "Servicios Técnicos & Mantenimiento",
    desc: "Recepción de solicitudes de urgencia, levantamiento de síntomas del equipo y asignación de visitas en terreno.",
    note: "Registro detallado de averías y confirmación de disponibilidad del cliente.",
  },
  {
    icon: Truck,
    name: "Transporte & Logística",
    desc: "Respuestas sobre estados de despacho, preguntas frecuentes de cobertura y cotizaciones preliminares de fletes o rutas.",
    note: "Disponibilidad 24/7 para conductores, despachadores y clientes corporativos.",
  },
  {
    icon: ShieldCheck,
    name: "Aseguradoras & Corredores",
    desc: "Orientación básica sobre pólizas, recopilación de antecedentes y agendamiento con corredores certificados.",
    note: "Gestión documental preliminar y filtro de necesidades de cobertura.",
  },
  {
    icon: Briefcase,
    name: "Servicios Profesionales B2B",
    desc: "Estudios legales, consultoras, firmas contables: calificación de empresas solicitantes y agendamiento de sesiones exploratorias.",
    note: "Filtrado por tamaño de empresa y alcance del proyecto solicitado.",
  },
  {
    icon: ShoppingBag,
    name: "Comercio & Retail",
    desc: "Atención multiconsulta sobre horarios, políticas de garantía, estados de compra y soporte post-venta.",
    note: "Descongestión de canales en periodos de alto tráfico comercial.",
  },
  {
    icon: Store,
    name: "Empresas Multi-Sucursal",
    desc: "Enrutamiento inteligente según geolocalización o preferencia de la sucursal más cercana para el cliente.",
    note: "Agendas diferenciadas por sede y consolidación en panel centralizado.",
  },
];

function IndustriasPage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex flex-col selection:bg-[#00C8FF]/30 selection:text-white">
      <Navbar />

      <main className="grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00C8FF] text-xs font-semibold tracking-widest uppercase mb-3 inline-block">
            ADAPTABILIDAD SECTORIAL
          </span>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider mb-6 text-white">
            INTELIGENCIA ARTIFICIAL <span className="text-[#00C8FF]">ADAPTADA A TU INDUSTRIA</span>
          </h1>
          <p className="text-lg text-[#A5B4C3] leading-relaxed">
            Cada sector tiene lenguaje, requerimientos de datos y flujos de conversión particulares.
            Entrenamos y configuramos agentes específicos para la realidad de tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industrias.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={i}
                className="group relative rounded-2xl bg-[#101B2A]/70 border border-[#00C8FF]/20 p-8 flex flex-col justify-between hover:border-[#00C8FF]/60 hover:bg-[#101B2A] transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-[#05070B] border border-[#00C8FF]/30 flex items-center justify-center text-[#00C8FF] mb-6 group-hover:scale-110 group-hover:border-[#00C8FF] transition-all">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl font-display uppercase tracking-wide text-white mb-3">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-[#A5B4C3] leading-relaxed mb-6">{ind.desc}</p>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-[#C7D2DD]/80 leading-relaxed italic">
                  {ind.note}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 rounded-3xl bg-linear-to-r from-[#101B2A] via-[#0b1420] to-[#101B2A] border border-[#00C8FF]/30 p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-4xl font-display uppercase tracking-wider text-white mb-4">
            ¿TU SECTOR TIENE FLUJOS ESPECIALES?
          </h3>
          <p className="text-sm sm:text-base text-[#A5B4C3] max-w-2xl mx-auto mb-8 leading-relaxed">
            Realizamos diagnósticos para evaluar tus integraciones existentes y diseñar un agente
            adaptado al vocabulario y procesos específicos de tu empresa.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00C8FF] text-[#05070B] font-bold text-sm uppercase tracking-wider hover:bg-[#7ae6ff] transition-all shadow-[0_0_25px_rgba(0,200,255,0.4)]"
          >
            <span>Evaluar mi Caso de Uso</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}
