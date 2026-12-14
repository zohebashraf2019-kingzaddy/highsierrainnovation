import type { Metadata } from "next";
import Reviews from "@/components/Reviews";
import { CTABand, PageHero } from "@/components/Sections";
import { getUI, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/reviews",
    title: lang === "en" ? "Customer Reviews" : "Opiniones de Clientes",
    description:
      lang === "en"
        ? "Read High Sierra Innovation customer reviews on Google or share your own experience with our Reno construction and remodeling team."
        : "Lea las opiniones de clientes de High Sierra Innovation en Google o comparta su experiencia con nuestro equipo en Reno.",
  });
}

export default async function ReviewsPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  return (
    <>
      <PageHero lang={lang} label={ui.reviews.label} title={ui.reviews.title} image="/images/projects/kitchen-white-shaker.webp" />
      <Reviews lang={lang} />
      <CTABand lang={lang} />
    </>
  );
}
