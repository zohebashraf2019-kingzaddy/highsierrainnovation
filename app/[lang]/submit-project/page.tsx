import type { Metadata } from "next";
import SubmitProjectForm from "@/components/forms/SubmitProjectForm";
import { PageHero } from "@/components/Sections";
import { getUI, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    lang,
    path: "/submit-project",
    title: lang === "en" ? "Submit Your Project Photos" : "Envíe las Fotos de Su Proyecto",
    description:
      lang === "en"
        ? "Past High Sierra Innovation customers can submit photos of completed projects for consideration in the company gallery. All submissions are reviewed before publishing."
        : "Los clientes de High Sierra Innovation pueden enviar fotos de proyectos terminados para la galería. Todos los envíos se revisan antes de publicarse.",
  });
}

export default async function SubmitPage({ params }: P) {
  const { lang } = await params;
  const ui = getUI(lang);
  return (
    <>
      <PageHero lang={lang} label={ui.submit.label} title={ui.submit.title} sub={ui.submit.body} image="/images/projects/kitchen-herringbone-07.webp" />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x max-w-4xl">
          <SubmitProjectForm lang={lang} />
        </div>
      </section>
    </>
  );
}
