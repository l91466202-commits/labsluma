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
        <div className="mb-14 max-w-2xl">
          <h2 className="font-display text-[1.75rem] font-semibold sm:text-[2.5rem]">
            <span className="text-foreground">{title}</span>
          </h2>
          {subtitle && (
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{subtitle}</p>
          )}
          <div className="mt-6 h-px w-16 bg-primary/60" />
        </div>
        {children}
      </div>
    </section>
  );
}
