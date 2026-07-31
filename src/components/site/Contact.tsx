import { useState, type FormEvent } from "react";
import { Mail, Send, MessageCircle, Phone, QrCode, Instagram, Twitter } from "lucide-react";
import { toast } from "sonner";
import { Section } from "./Section";

const channels = [
  { icon: Mail, label: "Email", value: "contact@toolslabs.io" },
  { icon: Send, label: "Telegram", value: "@toolslabs" },
  { icon: Phone, label: "WhatsApp", value: "+1 (555) 018-2049" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Transmission received. We'll reply within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };

  const field =
    "w-full rounded-md border border-border bg-background/60 px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <Section
      id="contact"
      title="📡 Connect With Us"
      subtitle="Reach out for inquiries, collaborations, or support."
      className="border-t border-primary/10"
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={onSubmit} className="glass-card space-y-4 p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required name="name" placeholder="Name" className={field} />
            <input required type="email" name="email" placeholder="Email" className={field} />
          </div>
          <input required name="subject" placeholder="Subject" className={field} />
          <textarea required name="message" rows={5} placeholder="Message" className={field} />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:glow-cyan"
          >
            <Send className="size-4" /> {sent ? "Sent" : "Transmit Message"}
          </button>
        </form>

        <div className="space-y-4">
          {channels.map((c) => (
            <div key={c.label} className="glass-card glass-card-hover flex items-center gap-4 p-5">
              <div className="flex size-10 items-center justify-center rounded-md border border-primary/40 bg-primary/10">
                <c.icon className="size-4 text-primary" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {c.label}
                </p>
                <p className="font-mono text-sm">{c.value}</p>
              </div>
            </div>
          ))}

          <div className="glass-card flex items-center gap-4 p-5">
            <div className="grid size-20 shrink-0 grid-cols-5 gap-0.5 rounded-md border border-primary/40 bg-background p-1.5">
              {Array.from({ length: 25 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    [0, 1, 2, 4, 5, 7, 9, 10, 12, 14, 16, 18, 20, 21, 22, 24].includes(i)
                      ? "bg-primary/80"
                      : "bg-transparent"
                  }
                />
              ))}
            </div>
            <div>
              <p className="flex items-center gap-2 font-display text-sm font-bold text-neon">
                <QrCode className="size-4" /> Quick Contact
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Scan to open our Telegram support channel instantly.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            {[Instagram, Twitter, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="Social link"
                className="flex size-11 items-center justify-center rounded-md border border-accent/40 text-accent transition-all hover:glow-magenta hover:bg-accent/10"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
