import type { Block } from "@/content/seo/types";
import { Inline } from "./Inline";
import s from "./seo.module.css";

export function Blocks({ body }: { body: Block[] }) {
  return body.map((b, i) => {
    if (typeof b === "string") return <p key={i}><Inline text={b} /></p>;
    if ("note" in b) return <p key={i} className={s.dt}>{b.note}</p>;
    if ("list" in b) {
      const L = b.list.ordered ? "ol" : "ul";
      return <L key={i} className={s.li}>{b.list.items.map((t) => <li key={t}><Inline text={t} /></li>)}</L>;
    }
    const { head, rows } = b.table;
    return (
      <div key={i} className={s.tw}>
        <table>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((c, j) => <td key={j}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}
