import { useEffect, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import { useCounter, useReveal } from "@/hooks/use-reveal";

const words = ["Automation", "AI", "Web Development", "Security Tools"];

function useTyping() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = words[i % words.length];
    const done = !deleting && text === full;
    const cleared = deleting && text === "";
    const delay = done ? 1400 : cleared ? 200 : deleting ? 40 : 80;

    const t = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        setI((v) => v + 1);
        return;
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return text;
}

function Trust({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const n = useCounter(value, visible);
  return (
    <div ref={ref} className="glass-card px-4 py-4 text-center">
      <div className="font-mono text-xl font-bold text-neon sm:text-2xl">
        {n.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function Hero() {
  const typed = useTyping();

  return (
    <section
      id="home"
      className="scanlines relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6"
    >
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-1/3 -z-0 size-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 size-[380px] rounded-full bg-accent/10 blur-[130px]" />
      <div className="float-shape absolute left-8 top-32 size-16 rotate-12 border border-primary/40" />
      <div
        className="float-shape absolute right-10 top-1/2 size-10 rounded-full border border-accent/50"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="float-shape absolute bottom-24 left-1/4 size-6 bg-primary/30"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative mx-auto w-full max-w-5xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
          <Terminal className="size-3" /> Tools Labs // Digital Studio
        </span>

        <h1 className="mt-8 font-display text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
          <span data-text="Build Digital Weapons." className="glitch block text-foreground">
            Build Digital Weapons.
          </span>
          <span className="mt-2 block text-gradient-neon">Rooted in Faith.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm text-muted-foreground sm:text-lg">
          Tools for the modern digital warrior — automation, AI, and development solutions.
        </p>

        <div className="mt-6 font-mono text-base text-accent sm:text-xl">
          <span className="text-muted-foreground">&gt;_ </span>
          <span className="text-neon-magenta">{typed}</span>
          <span className="caret text-primary">█</span>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#products"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-7 py-3 font-mono text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:glow-cyan sm:w-auto"
          >
            Explore Tools
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-md border border-accent px-7 py-3 font-mono text-sm font-bold uppercase tracking-widest text-accent transition-all hover:glow-magenta hover:bg-accent/10 sm:w-auto"
          >
            Contact Us
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Trust value={200} suffix="+" label="Clients Served" />
          <Trust value={20} suffix="+" label="Tools Launched" />
          <Trust value={3000} suffix="+" label="Modules Available" />
          <Trust value={98} suffix="%" label="Satisfaction Rate" />
        </div>
      </div>
    </section>
  );
}
