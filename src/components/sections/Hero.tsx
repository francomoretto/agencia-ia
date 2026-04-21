"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ChevronDown } from "lucide-react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260411_104032_69319010-2458-492b-b04d-b40a5dfa4482.mp4";

const stats = [
  { value: "+120", label: "Negocios automatizados" },
  { value: "70%", label: "Reducción de costos" },
  { value: "3×", label: "Más conversiones" },
  { value: "24/7", label: "Operación continua" },
];

export default function Hero() {
  const vidARef = useRef<HTMLVideoElement>(null);
  const vidBRef = useRef<HTMLVideoElement>(null);
  const [activeVid, setActiveVid] = useState<"a" | "b">("a");
  const crossfadingRef = useRef(false);

  const [introExit, setIntroExit] = useState(false);
  const [introGone, setIntroGone] = useState(false);

  // ─── Seamless video crossfade ───
  useEffect(() => {
    const BEFORE = 1.8;
    const currentRef = activeVid === "a" ? vidARef : vidBRef;
    const nextRef = activeVid === "a" ? vidBRef : vidARef;
    const vid = currentRef.current;
    if (!vid) return;

    const handleTimeUpdate = () => {
      if (
        !crossfadingRef.current &&
        vid.duration &&
        vid.currentTime >= vid.duration - BEFORE
      ) {
        crossfadingRef.current = true;
        const next = nextRef.current;
        if (next) {
          next.currentTime = 0;
          next.play().catch(() => {});
        }
        setActiveVid((prev) => (prev === "a" ? "b" : "a"));
        setTimeout(() => {
          crossfadingRef.current = false;
        }, 1500);
      }
    };

    vid.addEventListener("timeupdate", handleTimeUpdate);
    return () => vid.removeEventListener("timeupdate", handleTimeUpdate);
  }, [activeVid]);

  // ─── Intro: scroll/interaction to dismiss (no auto) ───
  useEffect(() => {
    if (introExit) return;

    // lock scroll while intro is visible
    document.body.style.overflow = "hidden";

    const dismiss = () => setIntroExit(true);

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) dismiss();
    };
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const deltaY = touchStartY - e.touches[0].clientY;
      if (deltaY > 10) dismiss();
    };
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.key === "PageDown" ||
        e.key === "Enter"
      )
        dismiss();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [introExit]);

  // Cleanup body scroll lock + remove from DOM after exit animation
  useEffect(() => {
    if (introExit) {
      document.body.style.overflow = "";
      const t = setTimeout(() => setIntroGone(true), 1000);
      return () => clearTimeout(t);
    }
  }, [introExit]);

  return (
    <>
      {/* ─── INTRO SCREEN (video + logo top + scroll hint) ─── */}
      <AnimatePresence>
        {!introGone && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-[999] overflow-hidden bg-black"
            initial={{ opacity: 1 }}
            animate={introExit ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Background videos */}
            <div className="absolute inset-0">
              <video
                ref={vidARef}
                autoPlay
                muted
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms] ${
                  activeVid === "a" ? "opacity-100" : "opacity-0"
                }`}
              >
                <source src={VIDEO_URL} type="video/mp4" />
              </video>
              <video
                ref={vidBRef}
                muted
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms] ${
                  activeVid === "b" ? "opacity-100" : "opacity-0"
                }`}
              >
                <source src={VIDEO_URL} type="video/mp4" />
              </video>
            </div>

            {/* Clean, subtle overlay — just enough for readability without dirtying video */}
            <div className="absolute inset-0 bg-black/25 z-[1]" />
            <div
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.7) 100%)",
              }}
            />

            {/* Top navbar-style logo */}
            <motion.div
              className="absolute top-0 left-0 right-0 z-10 flex justify-center pt-5 sm:pt-6 md:pt-7"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="glass rounded-full px-6 py-2.5 sm:px-8 sm:py-3">
                <span className="text-[18px] sm:text-[20px] md:text-[22px] font-extrabold tracking-[-0.04em] text-white">
                  Auto<span className="grad-text">Flow</span>
                </span>
              </div>
            </motion.div>

            {/* Center hint text */}
            <motion.div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              <p className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.25em] text-white/70 font-medium">
                Automatización · Inteligencia Artificial · Resultados
              </p>
            </motion.div>

            {/* Bottom scroll indicator */}
            <motion.div
              className="absolute bottom-8 sm:bottom-10 md:bottom-12 left-0 right-0 z-10 flex flex-col items-center gap-2 pointer-events-none"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.9 }}
            >
              <span className="text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-white/60 font-medium">
                Desliza para continuar
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ChevronDown size={18} className="text-white/60" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── HERO SECTION (no video, clean dark bg with gradients) ─── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-24 md:pb-0">
        {/* Ambient background gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, oklch(0.45 0.2 285 / 0.25), transparent 55%), radial-gradient(ellipse at 80% 30%, oklch(0.45 0.18 250 / 0.18), transparent 50%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)",
          }}
        />

        {/* Grid pattern subtle */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 80% 50% at 50% 30%, black 40%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 50% at 50% 30%, black 40%, transparent 80%)",
          }}
        />

        {/* Content */}
        <div className="relative z-[2] w-full max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-violet-500/12 border border-violet-500/28 text-violet-400 text-[11px] sm:text-[12px] font-medium px-3.5 sm:px-4 py-1.5 rounded-full mb-5 sm:mb-7 backdrop-blur-sm">
              <span
                className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0"
                style={{ animation: "pulse-dot 2s ease infinite" }}
              />
              <span className="truncate">Automatización con IA · Nueva generación</span>
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(36px,6.5vw,84px)] font-black tracking-[-0.04em] leading-[1.02] mb-5 sm:mb-6 max-w-[760px]">
              Automatizá procesos clave
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              con <span className="grad-text">Inteligencia Artificial</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[15px] sm:text-[17px] md:text-[19px] text-white/55 max-w-[520px] leading-[1.7] mb-8 sm:mb-10">
              Reducí tareas manuales, mejorá tiempos de respuesta y escalá operaciones
              con sistemas de IA diseñados para tu negocio.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
              <ButtonLink href="#contacto" size="lg" className="justify-center sm:justify-start">
                Agendar llamada gratuita <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink
                href="#soluciones"
                variant="glass"
                size="lg"
                className="justify-center sm:justify-start"
              >
                Ver automatizaciones
              </ButtonLink>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-10 mt-12 sm:mt-16 pt-7 sm:pt-9 border-t border-white/[0.07]">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.04em] grad-text">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-[12px] text-white/40 mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
