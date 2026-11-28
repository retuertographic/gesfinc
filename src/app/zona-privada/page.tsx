import type { Metadata } from "next";
import "@/components/sites/gesfinc/gesfinc.css";
import "@/components/sites/gesfinc/contacto/contacto.css";
import { withBase } from "@/lib/base-path";
import { Icon } from "@/components/sites/gesfinc/icons";
import { apps } from "@/components/sites/gesfinc/data";
import {
  PageHero,
  RedButtons,
} from "@/components/sites/gesfinc/contacto/parts";
import { ctFonts } from "@/components/sites/gesfinc/contacto/fonts";
import { SiteFooter } from "@/components/sites/gesfinc/shared";

export const metadata: Metadata = {
  title: "Zona Privada – Gesfinc Canarias",
  description:
    "Área privada para propietarios y comunidades clientes de Gesfinc Canarias: acceso a través de la App Gesfinc.",
};

export default function ZonaPrivadaPage() {
  return (
    <main className={`gf gf-ct gf-ct--sala ${ctFonts}`}>
      <PageHero title="Zona Privada">
        <p>
          Los propietarios y comunidades clientes de Gesfinc Canarias acceden a
          su área privada a través de la App Gesfinc: documentación de la
          comunidad, comunicación de incidencias y Sala de Juntas por
          videoconferencia.
        </p>
        <div className="gf-ct-sala-apps">
          <a className="gf-ct-sala-app" href={apps.ios}>
            <Icon name="apple" /> Descargar para iOS
          </a>
          <a className="gf-ct-sala-app" href={apps.android}>
            <Icon name="android" /> Descargar para Android
          </a>
        </div>
      </PageHero>
      <section className="gf-container gf-zp">
        <h2>¿Aún no tiene acceso?</h2>
        <p>
          Solicite sus datos de acceso llamando al{" "}
          <a href="tel:+34922975075">922 975 075</a>, escribiendo a{" "}
          <a href="mailto:info@gesfinc.es">info@gesfinc.es</a> o desde el
          formulario de contacto.
        </p>
      </section>
      <RedButtons
        items={[
          { label: "Contactar", href: withBase("/contactar") },
          {
            label: "Comunicar incidencia",
            href: withBase("/formulario-de-contacto-app"),
          },
          { label: "Sala de Juntas", href: withBase("/sala-de-juntas") },
        ]}
      />
      <div className="gf-ct-sala-gap" aria-hidden="true" />
      <SiteFooter />
    </main>
  );
}
