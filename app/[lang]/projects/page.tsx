import type { Metadata } from "next";
import ProjectGallery from "@/components/ProjectGallery";
import { CTABand, PageHero, SubmitTeaser } from "@/components/Sections";
import { getUI, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/projects",
    title: lang === "en" ? "Project Portfolio — Reno Construction & Remodeling" : "Portafolio de Proyectos — Construcción y Remodelación en Reno",
    description:
      lang === "en"
        ? "Browse High Sierra Innovation project photography: kitchens, bathrooms, flooring, roofing and new construction across the Reno-Tahoe region."
        : "Vea fotografías de proyectos de High Sierra Innovation: cocinas, baños, pisos, techos y construcción nueva en la región de Reno-Tahoe.",
  });
}

export default async function ProjectsPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  return (
    <>
      <PageHero lang={lang} label={ui.projects.label} title={ui.projects.title} sub={ui.projects.intro} image="/images/projects/kitchen-herringbone-04.webp" />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x">
          <ProjectGallery lang={lang} />
        </div>
      </section>
      <SubmitTeaser lang={lang} />
      <CTABand lang={lang} />
    </>
  );
}
