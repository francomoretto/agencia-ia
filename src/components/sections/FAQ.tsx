"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionTag from "@/components/ui/SectionTag";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "¿Cuánto cuesta implementar una automatización?",
    answer:
      "Los precios varían según la complejidad del proyecto. Ofrecemos desde implementaciones básicas hasta proyectos enterprise personalizados. En la llamada gratuita te damos un presupuesto sin compromiso y sin sorpresas.",
  },
  {
    question: "¿Cuánto tiempo tarda la implementación?",
    answer:
      "Las automatizaciones simples —como un bot de WhatsApp— se despliegan en 3 a 5 días hábiles. Los proyectos completos suelen tomar entre 1 y 3 semanas, sin interrumpir tu operación actual.",
  },
  {
    question: "¿Se integra con las herramientas que ya uso?",
    answer:
      "Sí. Trabajamos con más de 200 plataformas: WhatsApp Business, Gmail, HubSpot, Salesforce, Notion, Slack, Shopify, MercadoLibre, Google Sheets, y muchas más. Si ya tenés un stack, lo conectamos.",
  },
  {
    question: "¿Necesito conocimientos técnicos para usar el sistema?",
    answer:
      "Para nada. Diseñamos los sistemas para que tu equipo los use sin formación técnica. Incluimos capacitación completa, documentación clara y soporte continuo post-implementación.",
  },
  {
    question: "¿Funciona para negocios pequeños o medianos?",
    answer:
      "Sí, especialmente para ellos. Las PyMEs son las que más se benefician porque les permite operar con la eficiencia de una empresa grande sin multiplicar su planilla. El ROI suele ser muy rápido.",
  },
  {
    question: "¿Qué pasa si algo falla?",
    answer:
      "Todos nuestros proyectos incluyen monitoreo proactivo. Ante cualquier falla recibimos alertas automáticas y actuamos antes de que afecte tu operación. También tenés acceso directo a nuestro equipo técnico.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.07]">
      <button
        className={cn(
          "w-full flex items-center justify-between gap-4 py-5 text-left",
          "text-[15px] font-semibold tracking-[-0.02em] transition-colors duration-200",
          open ? "text-violet-400" : "text-[#f0f0f8] hover:text-violet-300"
        )}
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span
          className={cn(
            "w-[22px] h-[22px] rounded-full border flex items-center justify-center flex-shrink-0",
            "transition-all duration-300",
            open
              ? "border-violet-400 text-violet-400 rotate-45"
              : "border-white/15 text-white/40"
          )}
        >
          <Plus size={12} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[14px] text-white/45 leading-[1.75]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-24 md:py-32 bg-[#0a0a18]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <AnimateIn className="text-center">
          <SectionTag>FAQ</SectionTag>
          <h2 className="text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.03em] leading-[1.15] mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-[15px] sm:text-[16px] text-white/45 max-w-[400px] mx-auto leading-[1.75]">
            Todo lo que necesitás saber antes de empezar.
          </p>
        </AnimateIn>

        <div className="max-w-[680px] mx-auto mt-10 sm:mt-14">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
