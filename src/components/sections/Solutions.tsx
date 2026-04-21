import AnimateIn from "@/components/ui/AnimateIn";
import GlassCard from "@/components/ui/GlassCard";
import SectionTag from "@/components/ui/SectionTag";
import { MessageSquare, Rocket, Brain, RefreshCw, Users, Workflow } from "lucide-react";

const services = [
  {
    Icon: MessageSquare,
    title: "Bots de WhatsApp con IA",
    description:
      "Atención, calificación de leads y ventas automatizadas en WhatsApp, las 24 horas, sin intervención humana.",
    features: [
      "Respuestas inteligentes con contexto",
      "Calificación automática de leads",
      "Integración con tu CRM",
      "Escalado a humano cuando es necesario",
    ],
  },
  {
    Icon: Rocket,
    title: "Automatización de Ventas",
    description:
      "Pipeline que se gestiona solo: seguimiento, nurturing y cierre de oportunidades sin trabajo manual.",
    features: [
      "Secuencias de emails personalizadas",
      "Scoring automático de oportunidades",
      "Recordatorios y tareas automáticas",
      "Reportes en tiempo real",
    ],
  },
  {
    Icon: Brain,
    title: "CRM con IA integrada",
    description:
      "Tu CRM se actualiza solo, clasifica clientes y predice quién va a comprar antes de que lo haga.",
    features: [
      "Enriquecimiento automático de datos",
      "Predicción de cierre por IA",
      "Sincronización multi-canal",
      "Alertas inteligentes",
    ],
  },
  {
    Icon: Workflow,
    title: "Automatización de Operaciones",
    description:
      "Conectamos todas tus herramientas en un flujo sin fricción: facturación, inventario, RRHH y más.",
    features: [
      "Integración con +200 plataformas",
      "Flujos personalizados sin código",
      "Reportes automáticos",
      "Alertas ante errores o anomalías",
    ],
  },
  {
    Icon: Users,
    title: "Calificación de Leads con IA",
    description:
      "Identificá automáticamente los prospectos con mayor intención de compra y priorizá tu esfuerzo donde vale.",
    features: [
      "Scoring predictivo en tiempo real",
      "Segmentación automática",
      "Integración con formularios y anuncios",
      "Reportes de calidad de leads",
    ],
  },
  {
    Icon: RefreshCw,
    title: "Seguimiento Automático de Ventas",
    description:
      "Ningún lead se enfría sin respuesta. Secuencias automáticas que mantienen vivo el interés hasta el cierre.",
    features: [
      "Seguimiento multicanal (email + WhatsApp)",
      "Detección de inactividad",
      "Templates personalizados por segmento",
      "Dashboard de conversión",
    ],
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="py-20 sm:py-24 md:py-32 bg-[#0a0a18]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn>
          <SectionTag>Nuestras soluciones</SectionTag>
          <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4 max-w-[580px]">
            Automatizaciones que <span className="grad-text">transforman</span> tu negocio
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/45 max-w-[480px] leading-[1.75]">
            Sistemas inteligentes para cada área de tu empresa, diseñados e implementados desde el día uno.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 gap-4 mt-10 sm:mt-14">
          {services.map(({ Icon, title, description, features }, i) => (
            <AnimateIn key={title} delay={i * 0.08}>
              <GlassCard className="p-6 sm:p-8 h-full flex flex-col">
                <div
                  className="w-12 h-12 rounded-[14px] flex items-center justify-center mb-5 flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.62 0.22 285), oklch(0.62 0.22 240))",
                    boxShadow: "0 4px 24px oklch(0.62 0.22 285 / 0.25)",
                  }}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="text-[18px] font-bold tracking-[-0.03em] mb-2.5">{title}</h3>
                <p className="text-[13px] text-white/45 leading-[1.75] mb-5">{description}</p>
                <ul className="list-none p-0 m-0 flex flex-col gap-2 mt-auto">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[12px] text-white/40">
                      <span className="w-1 h-1 rounded-full bg-violet-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
