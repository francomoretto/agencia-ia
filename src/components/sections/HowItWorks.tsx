import AnimateIn from "@/components/ui/AnimateIn";
import SectionTag from "@/components/ui/SectionTag";

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Analizamos tus procesos actuales e identificamos los cuellos de botella con mayor impacto en eficiencia y revenue.",
  },
  {
    number: "02",
    title: "Diseño del flujo",
    description:
      "Mapeamos el flujo ideal con integraciones a tus herramientas existentes, sin necesidad de migrar sistemas.",
  },
  {
    number: "03",
    title: "Implementación",
    description:
      "Construimos y desplegamos todo el sistema. Tu equipo no necesita detenerse ni cambiar su operación.",
  },
  {
    number: "04",
    title: "Optimización continua",
    description:
      "Monitoreamos resultados, ajustamos parámetros y maximizamos el ROI de cada automatización implementada.",
  },
];

export default function HowItWorks() {
  return (
    <section id="proceso" className="py-20 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn className="text-center">
          <SectionTag>Proceso</SectionTag>
          <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4">
            Simple. Rápido. Sin fricciones.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/45 max-w-[440px] mx-auto leading-[1.75]">
            Desde el diagnóstico hasta la automatización corriendo, en menos de 2 semanas.
          </p>
        </AnimateIn>

        <div className="relative mt-12 sm:mt-16">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-[27px] left-[calc(12.5%+27px)] right-[calc(12.5%+27px)] h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.62 0.22 285 / 0.4), transparent)",
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 md:gap-0">
            {steps.map(({ number, title, description }, i) => (
              <AnimateIn key={number} delay={i * 0.1}>
                <div className="text-center px-4">
                  <div
                    className="w-[54px] h-[54px] rounded-full flex items-center justify-center mx-auto mb-5 relative z-10"
                    style={{
                      background: "#0f0f20",
                      border: "1.5px solid oklch(0.62 0.22 285 / 0.35)",
                    }}
                  >
                    <span className="text-[15px] font-extrabold text-violet-400">{number}</span>
                  </div>
                  <h3 className="text-[15px] font-bold tracking-[-0.02em] mb-2">{title}</h3>
                  <p className="text-[12px] text-white/40 leading-[1.75]">{description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
