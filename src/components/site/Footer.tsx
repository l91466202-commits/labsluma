import { Instagram, MessageCircle, Twitter, Zap } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Automation", href: "#automation" },
  { label: "AI", href: "#webdev" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-primary/15 bg-background px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="size-5 text-primary" />
              <span className="font-display text-base font-bold tracking-[0.2em] text-neon">
                TOOLS LABS
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Building digital weapons. Rooted in faith.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label="Social link"
                  className="flex size-10 items-center justify-center rounded-md border border-border text-primary transition-all hover:border-primary hover:glow-cyan"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Legal</h3>
            <ul className="mt-4 space-y-2">
              {["Privacy Policy", "Terms of Service", "Disclaimer"].map((l) => (
                <li key={l}>
                  <a
                    href="#legal"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 rounded-md border border-primary/15 bg-primary/5 px-4 py-3 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          200+ Clients | 20+ Products | 3000+ Modules | 98% Satisfaction
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2025 Tools Labs. All rights reserved.</p>
          <p>Made with ❤️ in the digital realm</p>
        </div>
      </div>
    </footer>
  );
}
