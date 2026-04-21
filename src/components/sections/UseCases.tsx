import AnimateIn from "@/components/ui/AnimateIn";
import GlassCard from "@/components/ui/GlassCard";
import SectionTag from "@/components/ui/SectionTag";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    industry: "Inmobiliaria",
    category: "Ventas & Leads",
    title: "Bot WhatsApp + CRM automatizado",
    before: { value: "12%", label: "tasa de cierre" },
    after: { value: "38%", label: "tasa de cierre" },
  },
  {
    industry: "Clínica Dental",
    category: "Atención al Cliente",
    title: "Turnos automáticos + recordatorios IA",
    before: { value: "35%", label: "ausencias" },
    after: { value: "8%", label: "ausencias" },
  },
  {
    industry: "E-commerce",
    category: "Marketing & Operaciones",
    title: "Emails + carritos abandonados",
    before: { value: "$42k", label: "revenue/mes" },
    after: { value: "$127k", label: "revenue/mes" },
  },
  {
    industry: "Agencia de Seguros",
    category: "Seguimiento de Leads",
    title: "Calificación automática + nurturing",
    before: { value: "48h", label: "tiempo de respuesta" },
    after: { value: "< 2min", label: "tiempo de respuesta" },
  },
  {
    industry: "Consultora Legal",
    category: "Operaciones Internas",
    title: "Gestión documental + alertas IA",
    before: { value: "4h/día", label: "en tareas manuales" },
    after: { value: "20min", label: "en tareas manuales" },
  },
  {
    industry: "Restaurante / Cadena",
    category: "Reservas & Atención",
    title: "Bot de reservas + seguimiento post-visita",
    before: { value: "60%", label: "ocupación promedio" },
    after: { value: "91%", label: "ocupación promedio" },
  },
];

export default function UseCases() {
  return (
    <section id="casos" className="py-20 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn className="text-center">
          <SectionTag>Casos de éxito</SectionTag>
          <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4">
            Antes y después
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/45 max-w-[420px] mx-auto leading-[1.75]">
            Resultados reales de negocios que ya automatizaron con nosotros.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 sm:mt-14">
          {cases.map(({ industry, category, title, before, after }, i) => (
            <AnimateIn key={title} delay={i * 0.07}>
              <GlassCard className="overflow-hidden h-full flex flex-col">
                <div className="px-6 py-4 border-b border-white/[0.06]">
                  <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-violet-400">
                    {industry}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[11px] text-white/35 tracking-[0.06em] uppercase mb-2.5">{category}</p>
                  <h3 className="text-[14px] font-bold tracking-[-0.02em] mb-5 leading-[1.4]">{title}</h3>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/30 mb-1">Antes</p>
                      <p className="text-[22px] font-extrabold tracking-[-0.04em]">{before.value}</p>
                      <p className="text-[11px] text-white/35 mt-0.5">{before.label}</p>
                    </div>
                    <ArrowRight size={16} className="text-white/20 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/30 mb-1">Después</p>
                      <p className="text-[22px] font-extrabold tracking-[-0.04em] text-violet-400">{after.value}</p>
                      <p className="text-[11px] text-white/35 mt-0.5">{after.label}</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
