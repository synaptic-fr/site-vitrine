import type { Faq as FaqItem } from "@/lib/seo";
import { Inline } from "./Inline";
import s from "./seo.module.css";

export const Faq = ({ items }: { items: FaqItem[] }) => (
  <section id="faq" className={`${s.blk} ${s.faq}`}>
    <h2>Questions fréquentes</h2>
    {items.map((f) => (
      <details key={f.q} className={s.fq}>
        <summary>{f.q}</summary>
        <p><Inline text={f.a} /></p>
      </details>
    ))}
  </section>
);
