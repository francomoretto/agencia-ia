import AnimateIn from "@/components/ui/AnimateIn";
import GlassCard from "@/components/ui/GlassCard";
import SectionTag from "@/components/ui/SectionTag";
import { Clock, TrendingDown, Unplug } from "lucide-react";

const problems = [
  {
    Icon: Clock,
    title: "Tiempo crítico desperdiciado",
    description:
      "Tu equipo dedica hasta 6 horas diarias en tareas repetitivas: copiar datos, enviar emails, actualizar planillas. Horas que deberían estar en crecer.",
  },
  {
    Icon: TrendingDown,
    title: "Leads que se enfrían",
    description:
      "Sin seguimiento inmediato, el 78% de los prospectos se pierden. Cada hora sin respuesta reduce dramáticamente la probabilidad de cierre.",
  },
  {
    Icon: Unplug,
    title: "Operaciones desconectadas",
    description:
      "WhatsApp, email, CRM y contabilidad funcionan por separado. Los errores se acumulan y los datos nunca están sincronizados cuando más los necesitás.",
  },
];

export default function Problem() {
  return (
    <section id="problema" className="py-20 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn>
          <SectionTag>El problema</SectionTag>
          <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4 max-w-[540px]">
            Estás dejando dinero sobre<br className="hidden md:block" /> la mesa cada día
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/45 max-w-[480px] leading-[1.75]">
            Cada hora que tu equipo gasta en tareas manuales es tiempo que no invierte en escalar el negocio.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10 sm:mt-14">
          {problems.map(({ Icon, title, description }, i) => (
            <AnimateIn key={title} delay={i * 0.1}>
              <GlassCard className="p-6 sm:p-7 h-full">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/18 flex items-center justify-center mb-5">
                  <Icon size={18} className="text-violet-400" />
                </div>
                <h3 className="text-[15px] font-bold tracking-[-0.02em] mb-2.5">{title}</h3>
                <p className="text-[13px] text-white/45 leading-[1.75]">{description}</p>
              </GlassCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
