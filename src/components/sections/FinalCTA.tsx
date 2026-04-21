import AnimateIn from "@/components/ui/AnimateIn";
import SectionTag from "@/components/ui/SectionTag";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="contacto" className="py-20 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn>
          <div
            className="relative max-w-[680px] mx-auto text-center px-6 sm:px-10 md:px-16 py-12 sm:py-16 md:py-20 rounded-3xl overflow-hidden glass glass-shimmer"
          >
            {/* Radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, oklch(0.62 0.22 285 / 0.18), transparent 70%)",
              }}
            />
            <div
              className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.5 0.22 285 / 0.15), transparent 70%)",
                top: "-100px",
                left: "50%",
                transform: "translateX(-50%)",
                filter: "blur(40px)",
              }}
            />

            <div className="relative">
              <SectionTag className="mb-5">Sin compromiso</SectionTag>
              <h2 className="text-[clamp(24px,4vw,44px)] font-black tracking-[-0.04em] leading-[1.15] mb-4">
                Empezá a automatizar<br />
                <span className="grad-text">hoy mismo</span>
              </h2>
              <p className="text-[15px] sm:text-[16px] text-white/45 mb-7 sm:mb-8 max-w-[420px] mx-auto leading-[1.75]">
                Agendá una llamada gratuita de 30 minutos. Analizamos tu negocio y te decimos exactamente qué automatizar primero.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
                <ButtonLink href="mailto:hola@autoflow.ai" size="lg" className="justify-center">
                  Agendar llamada gratuita <ArrowRight size={16} />
                </ButtonLink>
                <ButtonLink href="#casos" variant="glass" size="lg" className="justify-center">
                  Ver casos de éxito
                </ButtonLink>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
