import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

export function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id={id} className={`relative px-4 py-20 sm:px-6 sm:py-28 ${className}`}>
      <div ref={ref} data-visible={visible} className="reveal mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
            <span className="text-gradient-neon">{title}</span>
          </h2>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          )}
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
        {children}
      </div>
    </section>
  );
}
