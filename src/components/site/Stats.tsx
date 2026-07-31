import { Section } from "./Section";
import { stats } from "@/data/site";
import { useCounter, useReveal } from "@/hooks/use-reveal";

function StatCard({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const n = useCounter(value, visible, 1400 + index * 150);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className="reveal glass-card glass-card-hover scanlines px-5 py-8 text-center"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="font-mono text-3xl font-black text-gradient-neon sm:text-4xl">
        {n.toLocaleString()}
        {suffix}
      </div>
      <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <Section
      id="stats"
      title="⚡ By The Numbers"
      subtitle="The impact we've made so far."
      className="border-y border-primary/10"
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>
    </Section>
  );
}
