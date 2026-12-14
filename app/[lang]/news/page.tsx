import type { Metadata } from "next";
import { CTABand, NewsCard, PageHero } from "@/components/Sections";
import { getUI, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/news",
    title: lang === "en" ? "News & Community" : "Noticias y Comunidad",
    description:
      lang === "en"
        ? "High Sierra Innovation in the news: News 4 & Fox 11 coverage of construction resuming on a fire-damaged home in Reno's Damonte Ranch neighborhood."
        : "High Sierra Innovation en las noticias: cobertura de News 4 y Fox 11 sobre la reanudación de la construcción de una casa dañada por incendio en Damonte Ranch, Reno.",
  });
}

export default async function NewsPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  return (
    <>
      <PageHero
        lang={lang}
        label={ui.news.label}
        title={lang === "en" ? "News & Community" : "Noticias y Comunidad"}
        sub={lang === "en" ? "High Sierra Innovation in the Reno community." : "High Sierra Innovation en la comunidad de Reno."}
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <NewsCard lang={lang} large />
          <p className="mt-8 max-w-3xl text-sm text-slate/70">
            {lang === "en"
              ? "Article content and imagery belong to their publisher. Use the link above to read the full story on the publisher's website."
              : "El contenido y las imágenes del artículo pertenecen a su editor. Use el enlace para leer la nota completa en el sitio del editor."}
          </p>
        </div>
      </section>
      <CTABand lang={lang} />
    </>
  );
}
