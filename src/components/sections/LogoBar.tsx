const logos = ["VentasPro", "MarketHub", "ClinicaMax", "LogiFlow", "EduTech AR", "RealEstate+"];

export default function LogoBar() {
  return (
    <section className="py-12 sm:py-14 border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8">
        <p className="text-center text-[10px] sm:text-[11px] text-white/30 tracking-[0.1em] uppercase mb-6 sm:mb-7">
          Confiado por empresas que ya automatizaron
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-6 sm:gap-x-10 gap-y-3 sm:gap-y-4">
          {logos.map((l) => (
            <span
              key={l}
              className="text-[13px] sm:text-[15px] font-bold tracking-[-0.02em] text-white/15 hover:text-white/40 transition-colors duration-300 cursor-default"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
