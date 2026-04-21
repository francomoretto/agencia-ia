import { cn } from "@/lib/utils";

interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionTag({ children, className }: SectionTagProps) {
  return (
    <span
      className={cn(
        "inline-block text-[11px] font-semibold tracking-[0.1em] uppercase",
        "px-3.5 py-[5px] rounded-full mb-5",
        "bg-violet-500/10 border border-violet-500/22 text-violet-400",
        className
      )}
    >
      {children}
    </span>
  );
}
