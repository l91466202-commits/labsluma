import { Star, ShieldCheck, MapPin } from "lucide-react";
import { Section } from "./Section";
import { reviews, type Review } from "@/data/site";

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-gold text-gold" />
      ))}
    </div>
  );
}

function ReviewCard({ r }: { r: Review }) {
  const initials = r.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  return (
    <article className="glass-card glass-card-hover flex w-[320px] shrink-0 flex-col gap-4 p-6 sm:w-[380px]">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-md border border-primary/40 bg-primary/10 font-mono text-sm font-bold text-primary">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-display text-sm font-bold">{r.name}</h3>
            <ShieldCheck className="size-4 shrink-0 text-primary" />
          </div>
          <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <MapPin className="size-3" /> {r.location}
          </p>
        </div>
      </div>

      <Stars />

      <p className="text-sm leading-relaxed text-muted-foreground">"{r.text}"</p>

      <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3">
        <span className="rounded border border-accent/40 bg-accent/10 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
          {r.product}
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">{r.date}</span>
      </div>
    </article>
  );
}

export function Reviews() {
  return (
    <Section
      id="reviews"
      title="⭐ What Our Clients Say"
      subtitle="Real reviews from real people who trusted us."
    >
      <div className="relative -mx-4 overflow-hidden sm:-mx-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
        <div className="marquee-track flex w-max gap-5 px-4 sm:px-6">
          {[...reviews, ...reviews].map((r, i) => (
            <ReviewCard key={`${r.name}-${i}`} r={r} />
          ))}
        </div>
      </div>
    </Section>
  );
}
