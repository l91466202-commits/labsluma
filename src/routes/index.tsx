import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Reviews } from "@/components/site/Reviews";
import { Products, Automation, WebDevelopment } from "@/components/site/Products";
import { Comparison } from "@/components/site/Comparison";
import { Legal } from "@/components/site/Legal";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const title = "Tools Labs — Building Digital Weapons. Rooted in Faith.";
const description =
  "Tools Labs is a cyberpunk technology studio for the Muslim community: automation AI, security tools, 3000+ modules and custom web development.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Reviews />
        <Products />
        <Automation />
        <WebDevelopment />
        <Comparison />
        <Legal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
