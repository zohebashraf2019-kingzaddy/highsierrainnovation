import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { PageHero } from "@/components/Sections";
import { type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({ lang, path: "/privacy", title: lang === "en" ? "Privacy Policy" : "Política de Privacidad", description: lang === "en" ? "How High Sierra Innovation collects and uses information submitted through this website." : "Cómo High Sierra Innovation recopila y usa la información enviada a través de este sitio." });
}

export default async function PrivacyPage({ params }: P) {
  const { lang } = await params;
  const en = lang === "en";
  const sections = en
    ? [
        { h: "Information we collect", p: ["When you contact us, request an estimate or submit project photos, we collect the information you provide — such as your name, email address, phone number, project address or ZIP code, project details and any photos you attach.", "Like most websites, our hosting provider may automatically log basic technical information such as IP address, browser type and pages visited for security and performance purposes."] },
        { h: "How we use it", p: ["We use the information you submit to respond to your inquiry, prepare estimates, schedule consultations and communicate with you about your project. Project photos you submit are reviewed by our team and are only published if you granted permission and we approve them."] },
        { h: "How it is delivered", p: ["Form submissions are delivered to our team by email through a transactional email provider. We do not sell your personal information."] },
        { h: "Third-party services", p: ["This website links to and embeds third-party services such as Google Maps, Google reviews, Instagram and news publishers. Those services have their own privacy policies."] },
        { h: "Your choices", p: [`To ask about, update or delete information you have sent us, contact ${site.email} or call ${site.phone.display}.`] },
        { h: "Contact", p: [`${site.legalName}, ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}.`] },
      ]
    : [
        { h: "Información que recopilamos", p: ["Cuando nos contacta, solicita un presupuesto o envía fotos de un proyecto, recopilamos la información que usted proporciona, como su nombre, correo, teléfono, dirección o código postal del proyecto, detalles del proyecto y las fotos que adjunte.", "Como la mayoría de los sitios web, nuestro proveedor de hospedaje puede registrar información técnica básica como dirección IP, tipo de navegador y páginas visitadas, por motivos de seguridad y rendimiento."] },
        { h: "Cómo la usamos", p: ["Usamos la información que envía para responder a su consulta, preparar presupuestos, agendar consultas y comunicarnos con usted sobre su proyecto. Las fotos enviadas son revisadas por nuestro equipo y solo se publican si usted otorgó permiso y las aprobamos."] },
        { h: "Cómo se entrega", p: ["Los formularios se entregan a nuestro equipo por correo electrónico mediante un proveedor de correo transaccional. No vendemos su información personal."] },
        { h: "Servicios de terceros", p: ["Este sitio enlaza e integra servicios de terceros como Google Maps, reseñas de Google, Instagram y medios de noticias, que tienen sus propias políticas de privacidad."] },
        { h: "Sus opciones", p: [`Para consultar, actualizar o eliminar información que nos haya enviado, escriba a ${site.email} o llame al ${site.phone.display}.`] },
        { h: "Contacto", p: [`${site.legalName}, ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}.`] },
      ];
  return (
    <>
      <PageHero lang={lang} label={en ? "LEGAL" : "LEGAL"} title={en ? "Privacy Policy" : "Política de Privacidad"} />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x">
          <Prose sections={sections} />
        </div>
      </section>
    </>
  );
}
