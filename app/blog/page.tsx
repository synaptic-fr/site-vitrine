import type { Metadata } from "next";
import Link from "next/link";
import { publishedArticles } from "@/content/blog";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { CtaBand } from "@/components/seo/CtaBand";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";
import { dateFr } from "@/lib/date";
import seo from "@/components/seo/seo.module.css";
import s from "./blog.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Blog : IA locale, agents et notes",
  description:
    "Le blog de Synaptic : agents IA, modèles de langage en local, NotebookLM, Obsidian et prise de notes, expliqués simplement et avec leurs sources.",
  path: "/blog",
  sharedImage: true,
});

export default function BlogPage() {
  const articles = publishedArticles();
  return (
    <>
      <main className={seo.main}>
        <Breadcrumb label="Blog" />
        <h1 className={seo.h1}>Le blog de Synaptic</h1>
        <p className={seo.lead}>Agents IA, modèles en local, prise de notes : des explications simples, avec leurs sources.</p>
        {articles.length === 0 && <p>Le premier article arrive bientôt.</p>}
        <div className={s.list}>
          {articles.map((a) => (
            <article key={a.slug} className={s.item}>
              <time dateTime={a.publishedAt}>{dateFr(a.publishedAt)}</time>
              <h2><Link href={`/blog/${a.slug}`}>{a.h1}</Link></h2>
              <p>{a.description}</p>
            </article>
          ))}
        </div>
      </main>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd([{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }])) }} />
    </>
  );
}
