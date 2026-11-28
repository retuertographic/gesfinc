import type { Metadata } from "next";
import "@/components/sites/gesfinc/gesfinc.css";
import "@/components/sites/gesfinc/contacto/contacto.css";
import { PageHero } from "@/components/sites/gesfinc/contacto/parts";
import { ctFonts } from "@/components/sites/gesfinc/contacto/fonts";
import { SearchResults } from "@/components/sites/gesfinc/search-results";
import { SiteFooter } from "@/components/sites/gesfinc/shared";

export const metadata: Metadata = {
  title: "Buscar – Gesfinc Canarias",
  description:
    "Busque en la web de Gesfinc Canarias: servicios, noticias y trámites.",
  robots: { index: false },
};

export default function BuscarPage() {
  return (
    <main className={`gf gf-ct gf-ct--sala ${ctFonts}`}>
      <PageHero title="Buscar">
        <p>Encuentre servicios, noticias y trámites de Gesfinc Canarias.</p>
      </PageHero>
      <section className="gf-container">
        <SearchResults />
      </section>
      <SiteFooter />
    </main>
  );
}
