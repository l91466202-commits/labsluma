import { AlertTriangle, ScrollText } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const disclaimer = [
  "All tools and software provided on this website are for EDUCATIONAL PURPOSES ONLY.",
  "These tools are designed to be used in ISOLATED ENVIRONMENTS (such as virtual machines, lab environments, or personal testing devices) for research, learning, and security testing.",
  "The user assumes full responsibility for how they use these tools. Misuse, unauthorized access, or illegal activities are strictly prohibited and are the sole responsibility of the user.",
  "Luma Labs is NOT responsible for any damage, legal consequences, or harm caused by the misuse of these tools.",
  "Always comply with local laws and regulations. Use responsibly.",
];

const terms = [
  "All tools are provided 'as is' without any warranties.",
  "Tools are for educational and testing purposes only.",
  "Users must comply with all applicable laws.",
  "We reserve the right to modify or discontinue any tool at any time.",
  "Refund policy: Digital products are non-refundable.",
  "You may not resell or redistribute any tool.",
  "We are not liable for any damages arising from the use of our tools.",
  "These terms may be updated without prior notice.",
];

export function Legal() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="legal" className="px-4 py-20 sm:px-6 sm:py-24">
      <div
        ref={ref}
        data-visible={visible}
        className="reveal mx-auto grid max-w-7xl gap-6 lg:grid-cols-2"
      >
        <article className="glass-card border-destructive/40 p-7">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-gold">
            <AlertTriangle className="size-5" /> Educational Purpose Only
          </h2>
          <div className="mt-5 space-y-4">
            {disclaimer.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
        </article>

        <article className="glass-card p-7">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-neon">
            <ScrollText className="size-5" /> Terms &amp; Services
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            By accessing and using this website, you agree to the following terms:
          </p>
          <ol className="mt-4 space-y-2.5">
            {terms.map((t, i) => (
              <li key={t} className="flex gap-3 text-sm text-muted-foreground">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {t}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
