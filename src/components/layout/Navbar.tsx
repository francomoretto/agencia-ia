"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proceso", href: "#proceso" },
  { label: "Casos", href: "#casos" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "pt-3" : "pt-4 sm:pt-5"
      )}
    >
      {/* Outer wrapper — handles horizontal padding so inner stays centered */}
      <div className="w-full px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div
            className={cn(
              "flex items-center justify-between py-2.5 sm:py-3 px-4 sm:px-6 transition-all duration-500 rounded-full",
              scrolled
                ? "glass shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                : "bg-transparent"
            )}
          >
            {/* Logo */}
            <a
              href="#"
              className="text-[17px] sm:text-[19px] font-extrabold tracking-[-0.04em] no-underline text-white flex-shrink-0"
            >
              Auto<span className="grad-text">Flow</span>
            </a>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-6 lg:gap-7 list-none m-0 p-0">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/45 hover:text-white text-[13px] font-medium no-underline transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <ButtonLink href="#contacto" size="sm">
                Agendar llamada →
              </ButtonLink>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center text-white/70 hover:text-white transition-colors rounded-full"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden w-full px-4 sm:px-6 mt-2">
          <div className="max-w-5xl mx-auto">
            <div className="glass rounded-2xl p-5">
              <ul className="list-none m-0 p-0 flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-white/70 hover:text-white text-[15px] font-medium no-underline transition-colors duration-200 block py-2.5"
                      onClick={() => setMobileOpen(false)}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-white/[0.06]">
                <ButtonLink
                  href="#contacto"
                  size="sm"
                  className="w-full justify-center"
                >
                  Agendar llamada →
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
