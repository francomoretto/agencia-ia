"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-semibold rounded-full cursor-pointer transition-all duration-200 relative overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50";

    const variants = {
      primary: [
        "text-white border-0",
        "bg-gradient-to-r from-violet-500 to-indigo-500",
        "shadow-[0_0_32px_rgba(130,90,255,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]",
        "hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(130,90,255,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
        "after:content-[''] after:absolute after:top-0 after:left-[-100%] after:w-[60%] after:h-full",
        "after:bg-gradient-to-r after:from-transparent after:via-white/15 after:to-transparent",
        "after:transition-[left] after:duration-500",
        "hover:after:left-[150%]",
      ].join(" "),
      glass: [
        "text-[#f0f0f8] border border-white/[0.14]",
        "bg-white/[0.07] backdrop-blur-xl",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_24px_rgba(0,0,0,0.3)]",
        "hover:bg-white/[0.12] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.4)]",
        "after:content-[''] after:absolute after:top-0 after:left-[-100%] after:w-[60%] after:h-full",
        "after:bg-gradient-to-r after:from-transparent after:via-white/8 after:to-transparent",
        "after:transition-[left] after:duration-500",
        "hover:after:left-[150%]",
      ].join(" "),
      ghost: [
        "text-white/60 hover:text-white border border-transparent hover:border-white/10",
        "hover:bg-white/5",
      ].join(" "),
    };

    const sizes = {
      sm: "text-[13px] px-5 py-2.5",
      md: "text-[15px] px-7 py-3.5",
      lg: "text-[16px] px-8 py-4",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  href: string;
  variant?: "primary" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full cursor-pointer transition-all duration-200 relative overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 no-underline";

  const variants = {
    primary: [
      "text-white border-0",
      "bg-gradient-to-r from-violet-500 to-indigo-500",
      "shadow-[0_0_32px_rgba(130,90,255,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]",
      "hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(130,90,255,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
      "after:content-[''] after:absolute after:top-0 after:left-[-100%] after:w-[60%] after:h-full",
      "after:bg-gradient-to-r after:from-transparent after:via-white/15 after:to-transparent",
      "after:transition-[left] after:duration-500",
      "hover:after:left-[150%]",
    ].join(" "),
    glass: [
      "text-[#f0f0f8] border border-white/[0.14]",
      "bg-white/[0.07] backdrop-blur-xl",
      "shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_24px_rgba(0,0,0,0.3)]",
      "hover:bg-white/[0.12] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.4)]",
      "after:content-[''] after:absolute after:top-0 after:left-[-100%] after:w-[60%] after:h-full",
      "after:bg-gradient-to-r after:from-transparent after:via-white/8 after:to-transparent",
      "after:transition-[left] after:duration-500",
      "hover:after:left-[150%]",
    ].join(" "),
    ghost: [
      "text-white/60 hover:text-white border border-transparent hover:border-white/10",
      "hover:bg-white/5",
    ].join(" "),
  };

  const sizes = {
    sm: "text-[13px] px-5 py-2.5",
    md: "text-[15px] px-7 py-3.5",
    lg: "text-[16px] px-8 py-4",
  };

  return (
    <a href={href} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </a>
  );
}

export default Button;
