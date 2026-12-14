import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { PageHero } from "@/components/Sections";
import { type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({ lang, path: "/accessibility", title: lang === "en" ? "Accessibility" : "Accesibilidad", description: lang === "en" ? "High Sierra Innovation's commitment to an accessible website." : "El compromiso de High Sierra Innovation con un sitio web accesible." });
}

export default async function AccessibilityPage({ params }: P) {
  const { lang } = await params;
  const en = lang === "en";
  const sections = en
    ? [
        { h: "Our commitment", p: ["We want everyone to be able to learn about our services and contact our team. This website is designed with keyboard navigation, descriptive image text, sufficient color contrast, reduced-motion support and screen-reader friendly structure in mind, with reference to WCAG 2.1 AA guidelines."] },
        { h: "Need help?", p: [`If you have difficulty using any part of this website, please call ${site.phone.display} or email ${site.email} and we'll gladly assist you and work to improve the experience.`] },
      ]
    : [
        { h: "Nuestro compromiso", p: ["Queremos que todas las personas puedan conocer nuestros servicios y contactar a nuestro equipo. Este sitio está diseñado considerando navegación por teclado, texto descriptivo en imágenes, contraste de color suficiente, soporte para movimiento reducido y una estructura compatible con lectores de pantalla, con referencia a las pautas WCAG 2.1 AA."] },
        { h: "¿Necesita ayuda?", p: [`Si tiene dificultades para usar alguna parte del sitio, llame al ${site.phone.display} o escriba a ${site.email} y con gusto le ayudaremos.`] },
      ];
  return (
    <>
      <PageHero lang={lang} label={en ? "ACCESSIBILITY" : "ACCESIBILIDAD"} title={en ? "Accessibility Statement" : "Declaración de Accesibilidad"} />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x">
          <Prose sections={sections} />
        </div>
      </section>
    </>
  );
}
