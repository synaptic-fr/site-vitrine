import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEO_PAGES, getSeoPage } from "@/content/seo";
import { breadcrumbLd, faqLd, jsonLd, pageMetadata, webPageLd } from "@/lib/seo";
import { Blocks } from "@/components/seo/Blocks";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { CtaBand } from "@/components/seo/CtaBand";
import { Faq } from "@/components/seo/Faq";
import { Related } from "@/components/seo/Related";
import { Toc } from "@/components/seo/Toc";
import s from "@/components/seo/seo.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => SEO_PAGES.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getSeoPage((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.description, path: `/${p.slug}` });
}

const fr = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

export default async function SeoPage({ params }: Props) {
  const p = getSeoPage((await params).slug);
  if (!p) notFound();
  const path = `/${p.slug}`;
  const toc = [...p.sections, { id: "faq", h2: "Questions fréquentes" }];
  const ld = [
    webPageLd({ title: p.title, description: p.description, path, dateModified: p.updatedAt }),
    breadcrumbLd([{ name: "Accueil", path: "/" }, { name: p.label, path }]),
    faqLd(p.faq),
  ];
  return (
    <>
      <main className={s.main}>
        <Breadcrumb label={p.label} />
        <h1 className={s.h1}>{p.h1}</h1>
        <p className={s.lead}>{p.lead}</p>
        <p className={s.date}>Mis à jour le <time dateTime={p.updatedAt}>{fr.format(new Date(p.updatedAt))}</time></p>
        <div className={s.lay}>
          <Toc items={toc} />
          <div>
            {p.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className={s.blk}>
                <h2>{sec.h2}</h2>
                <Blocks body={sec.body} />
              </section>
            ))}
            <Faq items={p.faq} />
            <Related slug={p.slug} />
          </div>
        </div>
      </main>
      <CtaBand />
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(x) }} />)}
    </>
  );
}
