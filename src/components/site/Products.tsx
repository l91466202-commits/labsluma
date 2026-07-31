import { Check, Star } from "lucide-react";
import { Section } from "./Section";
import { automation, products, webDev, type Product } from "@/data/site";

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const save = p.real - p.offer;

  return (
    <article
      className="glass-card glass-card-hover scanlines relative flex flex-col p-6"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span className="pulse-badge absolute -top-3 right-4 rounded-full border border-accent/60 bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
        {p.badge}
      </span>

      <div className="text-3xl">{p.icon}</div>
      <h3 className="mt-4 font-display text-base font-bold leading-snug">{p.name}</h3>
      {p.description && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
      )}

      {p.features && (
        <ul className="mt-4 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="size-3.5 text-primary" /> {f}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-end gap-3">
        <span className="font-mono text-3xl font-black text-neon">${p.offer}</span>
        <span className="mb-1 font-mono text-sm text-muted-foreground line-through">
          ${p.real}
        </span>
        <span className="mb-1 ml-auto rounded border border-gold/50 bg-gold/10 px-2 py-0.5 font-mono text-[11px] font-bold text-gold">
          Save ${save}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
        <span className="flex items-center gap-1 font-mono text-xs text-gold">
          <Star className="size-3.5 fill-gold" /> {p.rating.toFixed(1)}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">{p.reviews}</span>
      </div>

      <a
        href="#contact"
        className="mt-5 inline-flex items-center justify-center rounded-md border border-primary/60 bg-primary/10 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-primary transition-all hover:glow-cyan hover:bg-primary hover:text-primary-foreground"
      >
        Get Access
      </a>
    </article>
  );
}

export function Products() {
  return (
    <Section
      id="products"
      title="⚡ Digital Arsenal"
      subtitle="Premium tools for the modern digital warrior."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <ProductCard key={p.name} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

export function Automation() {
  return (
    <Section
      id="automation"
      title="🤖 Automation AI"
      subtitle="Intelligent agents for your digital world."
      className="border-y border-accent/10"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {automation.map((p, i) => (
          <ProductCard key={p.name} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

export function WebDevelopment() {
  return (
    <Section
      id="webdev"
      title="💻 Web Development"
      subtitle="Custom websites and web apps crafted for your needs."
    >
      <div className="mx-auto max-w-md">
        <ProductCard p={webDev} />
      </div>
    </Section>
  );
}
