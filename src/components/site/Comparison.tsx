import { Section } from "./Section";
import { comparison } from "@/data/site";

export function Comparison() {
  return (
    <Section
      id="compare"
      title="📊 Compare & Save"
      subtitle="Every tool, every price — full transparency."
      className="border-y border-primary/10"
    >
      <div className="glass-card overflow-x-auto">
        <table className="w-full min-w-[620px] text-left">
          <thead>
            <tr className="border-b border-primary/20">
              {["Product", "Real Price", "Offer Price", "You Save", "Rating"].map((h) => (
                <th
                  key={h}
                  className="px-5 py-4 font-mono text-[11px] uppercase tracking-widest text-primary"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr
                key={row.name}
                className="border-b border-border/50 transition-colors last:border-0 hover:bg-primary/5"
              >
                <td className="px-5 py-4 text-sm font-medium">{row.name}</td>
                <td className="px-5 py-4 font-mono text-sm text-muted-foreground line-through">
                  ${row.real}
                </td>
                <td className="px-5 py-4 font-mono text-sm font-bold text-neon">${row.offer}</td>
                <td className="px-5 py-4 font-mono text-sm font-bold text-gold">
                  ${row.real - row.offer}
                </td>
                <td className="px-5 py-4 font-mono text-sm text-accent">
                  {row.rating.toFixed(1)}⭐
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
