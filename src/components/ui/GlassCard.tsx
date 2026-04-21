import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass glass-shimmer rounded-2xl",
        hover && "transition-transform duration-300 hover:-translate-y-1.5",
        className
      )}
    >
      {children}
    </div>
  );
}
