const serviceLinks = [
  { label: "Bots de WhatsApp", href: "#soluciones" },
  { label: "Automatización de ventas", href: "#soluciones" },
  { label: "CRM inteligente", href: "#soluciones" },
  { label: "Operaciones", href: "#soluciones" },
];

const companyLinks = [
  { label: "Sobre nosotros", href: "#" },
  { label: "Casos de éxito", href: "#casos" },
  { label: "Blog", href: "#" },
  { label: "Contacto", href: "#contacto" },
];

const contactLinks = [
  { label: "hola@autoflow.ai", href: "mailto:hola@autoflow.ai" },
  { label: "+54 11 0000-0000", href: "tel:+5401100000000" },
  { label: "Buenos Aires, Argentina", href: "#" },
];

const socials = [
  { label: "LinkedIn", href: "#", symbol: "in" },
  { label: "Instagram", href: "#", symbol: "ig" },
  { label: "WhatsApp", href: "#", symbol: "wa" },
  { label: "X", href: "#", symbol: "𝕏" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 py-12 sm:py-14 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-[19px] font-extrabold tracking-[-0.04em] mb-3">
              Auto<span className="grad-text">Flow</span>
            </div>
            <p className="text-[13px] text-white/35 leading-[1.65] max-w-[220px]">
              Automatizaciones con IA para negocios que quieren crecer sin escalar costos.
            </p>
          </div>

          {/* Servicios */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">
              Servicios
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[13px] text-white/30 hover:text-white no-underline transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">
              Empresa
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[13px] text-white/30 hover:text-white no-underline transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">
              Contacto
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
              {contactLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[13px] text-white/30 hover:text-white no-underline transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-7">
          <p className="text-[12px] text-white/20">
            © 2026 AutoFlow IA. Todos los derechos reservados.
          </p>
          <div className="flex gap-2.5">
            {socials.map(({ label, href, symbol }) => (
              <a
                key={label}
                href={href}
                title={label}
                className="w-[34px] h-[34px] rounded-lg glass flex items-center justify-center text-[13px] text-white/40 hover:text-white no-underline transition-all duration-200 hover:-translate-y-0.5"
              >
                {symbol}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
