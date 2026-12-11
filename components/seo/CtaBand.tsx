import Link from "next/link";
import s from "./seo.module.css";

export const CtaBand = () => (
  <section className={s.cta}>
    <div className={`${s.main} ${s.ctaIn}`}>
      <div style={{ maxWidth: "36em" }}>
        <h2>{"Essayez-le sur vos propres documents."}</h2>
        <p>{"Nous écrirons d'abord aux équipes inscrites, avec la date d'ouverture et les conditions de licence."}</p>
      </div>
      <Link className={s.cbtn} href="/#liste">{"Rejoindre la liste d'attente"}</Link>
    </div>
  </section>
);
