import s from "./seo.module.css";

export const Toc = ({ items }: { items: { id: string; h2: string }[] }) => (
  <nav className={s.side} aria-label="Sommaire">
    {items.map((it) => <a key={it.id} className={s.toc} href={`#${it.id}`}>{it.h2}</a>)}
  </nav>
);
