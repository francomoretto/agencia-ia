import AnimateIn from "@/components/ui/AnimateIn";
import GlassCard from "@/components/ui/GlassCard";
import SectionTag from "@/components/ui/SectionTag";
import { Zap, Target, ShieldCheck, BarChart3 } from "lucide-react";

const benefits = [
  {
    Icon: Zap,
    title: "Escalabilidad inmediata",
    description:
      "Tus procesos escalan sin contratar más personal. Un agente de IA atiende miles de clientes de forma simultánea.",
  },
  {
    Icon: Target,
    title: "Más conversiones",
    description:
      "El seguimiento inmediato y personalizado multiplica la tasa de cierre. Nunca más un lead sin respuesta en tiempo.",
  },
  {
    Icon: ShieldCheck,
    title: "Cero errores humanos",
    description:
      "Los flujos automatizados ejecutan exactamente lo diseñado, sin olvidos, sin variaciones, sin inconsistencias.",
  },
  {
    Icon: BarChart3,
    title: "Visibilidad total",
    description:
      "Dashboards en tiempo real para tomar decisiones basadas en datos concretos, no en intuición o suposiciones.",
  },
];

const metrics = [
  { value: "70%", label: "Reducción en costos operativos" },
  { value: "3×", label: "Más conversiones de leads" },
  { value: "24/7", label: "Operación sin parar" },
  { value: "14d", label: "Tiempo promedio de implementación" },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 sm:py-24 md:py-32 bg-[#0a0a18]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: list */}
          <div>
            <AnimateIn>
              <SectionTag>Beneficios</SectionTag>
              <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4">
                Resultados que se<br className="hidden md:block" /> ven en el balance
              </h2>
            </AnimateIn>
            <div className="flex flex-col gap-6 mt-8">
              {benefits.map(({ Icon, title, description }, i) => (
                <AnimateIn key={title} delay={i * 0.08}>
                  <div className="flex gap-4 items-start">
                    <div className="w-9 h-9 rounded-[9px] bg-violet-500/10 border border-violet-500/18 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={16} className="text-violet-400" />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold tracking-[-0.02em] mb-1">{title}</div>
                      <div className="text-[13px] text-white/40 leading-[1.65]">{description}</div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>

          {/* Right: metrics */}
          <AnimateIn delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {metrics.map(({ value, label }) => (
                <GlassCard key={label} className="p-5 sm:p-7">
                  <div className="text-[32px] sm:text-[38px] font-black tracking-[-0.04em] leading-none mb-2 grad-text">
                    {value}
                  </div>
                  <div className="text-[11px] sm:text-[12px] text-white/40 leading-snug">{label}</div>
                </GlassCard>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
