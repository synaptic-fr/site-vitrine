import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, publishedArticles } from "@/content/blog";
import { getSeoPage } from "@/content/seo";
import { articleLd, breadcrumbLd, faqLd, jsonLd, pageMetadata } from "@/lib/seo";
import { dateFr } from "@/lib/date";
import { Blocks } from "@/components/seo/Blocks";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { CtaBand } from "@/components/seo/CtaBand";
import { Faq } from "@/components/seo/Faq";
import { Toc } from "@/components/seo/Toc";
import s from "@/components/seo/seo.module.css";

// dynamicParams reste à true : un article paru après le build est rendu à la première visite.
export const generateStaticParams = () => publishedArticles().map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/blog/${a.slug}`, sharedImage: true });
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/blog/${a.slug}`;
  const page = getSeoPage(a.page)!;
  const others = publishedArticles().filter((x) => x !== a).slice(0, 4);
  const toc = [...a.sections, { id: "faq", h2: "Questions fréquentes" }, { id: "sources", h2: "Sources" }];
  const ld = [
    articleLd({ ...a, path }),
    breadcrumbLd([{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }, { name: a.label, path }]),
    faqLd(a.faq),
  ];
  return (
    <>
      <main className={s.main}>
        <Breadcrumb parent={{ href: "/blog", label: "Blog" }} label={a.label} />
        <h1 className={s.h1}>{a.h1}</h1>
        <p className={s.lead}>{a.lead}</p>
        <p className={s.date}>
          Publié le <time dateTime={a.publishedAt}>{dateFr(a.publishedAt)}</time> par l&apos;équipe Synaptic
        </p>
        <div className={s.lay}>
          <Toc items={toc} />
          <div>
            {a.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className={s.blk}>
                <h2>{sec.h2}</h2>
                <Blocks body={sec.body} />
              </section>
            ))}
            <Faq items={a.faq} />
            <section id="sources" className={s.blk}>
              <h2>Sources</h2>
              <p className={s.dt}>Pages consultées le {dateFr(a.checkedAt)}. Les offres et les limites peuvent changer.</p>
              <ul className={s.li}>
                {a.sources.map((x) => <li key={x.url}><a href={x.url}>{x.label}</a></li>)}
              </ul>
            </section>
            <div className={s.relBox}>
              <p className={s.relTitle}>À lire aussi</p>
              <nav className={s.rel} aria-label="Pages liées">
                <Link href={`/${page.slug}`}>{page.label}</Link>
                {others.map((x) => <Link key={x.slug} href={`/blog/${x.slug}`}>{x.label}</Link>)}
              </nav>
            </div>
          </div>
        </div>
      </main>
      <CtaBand />
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(x) }} />)}
    </>
  );
}
