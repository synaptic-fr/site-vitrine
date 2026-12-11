"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { joinWaitlist } from "@/app/actions";
import type { WaitlistResult } from "@/lib/waitlist";
import { nameFrom } from "@/lib/nameFrom";
import { CONSENT } from "@/lib/consent";
import { emailError } from "./emailError";
import { setAxo } from "./axoBus";
import s from "./WaitlistForm.module.css";

export function WaitlistForm({ inputId, hero = false }: { inputId: string; hero?: boolean }) {
  const [state, action, pending] = useActionState<WaitlistResult | null, FormData>(joinWaitlist, null);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [consent, setConsent] = useState(false);
  const [cErr, setCErr] = useState("");
  const [seen, setSeen] = useState<WaitlistResult | null>(null); // réponse serveur déjà effacée par la saisie
  const input = useRef<HTMLInputElement>(null);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const errId = `${inputId}-err`, cId = `${inputId}-consent`, cErrId = `${cId}-err`;
  const srv = state && !state.ok && state !== seen ? state : null;
  const shown = err || (srv && srv.field !== "consent" ? srv.message : "");
  const cShown = cErr || (srv && srv.field === "consent" ? srv.message : "");

  useEffect(() => { if (state && !state.ok) setAxo("hesite"); }, [state]);
  useEffect(() => () => clearTimeout(typing.current), []);

  const onChange = (v: string) => {
    setEmail(v); setErr(""); setSeen(state); setAxo("reflechit");
    clearTimeout(typing.current);
    typing.current = setTimeout(() => setAxo("ecoute"), 900);
  };
  const onBlur = () => {
    if (pending) return;
    if (!email.trim()) return setAxo("pret");
    const e = emailError(email);
    if (e) { setErr(e); setAxo("hesite"); }
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const msg = emailError(email);
    if (msg) { e.preventDefault(); setErr(msg); setAxo("hesite"); setTimeout(() => input.current?.focus(), 30); return; }
    if (!consent) { e.preventDefault(); setCErr(CONSENT); setAxo("hesite"); document.getElementById(cId)?.focus(); return; }
    // le prénom reste dans l'onglet (jamais dans l'URL) : /merci l'affiche dans le graphe
    try { sessionStorage.setItem("syn-inscrit", nameFrom(email)); } catch {}
    setAxo("passe");
  };

  return (
    <form action={action} onSubmit={onSubmit} noValidate className={s.form}>
      <label htmlFor={inputId} className={s.label}>E-mail professionnel</label>
      <div className={s.row}>
        <input
          ref={input} id={inputId} name="email" className={s.inp} type="email" autoComplete="email" placeholder="prenom.nom@entreprise.fr"
          value={email} onChange={e => onChange(e.target.value)}
          onFocus={hero ? () => { if (!shown) setAxo("ecoute"); } : undefined}
          onBlur={hero ? onBlur : undefined}
          aria-invalid={!!shown} aria-describedby={shown ? errId : undefined}
        />
        <button className="btn" type="submit" disabled={pending}>{pending ? "Envoi…" : "Rejoindre la liste"}</button>
      </div>
      {/* piège anti-robot : invisible pour les humains */}
      <input name="ne_pas_remplir" tabIndex={-1} autoComplete="off" aria-hidden="true" className={s.hp} defaultValue="" />
      {shown && <div id={errId} role="alert" className={s.err}>{shown}</div>}
      <label className={s.consent} htmlFor={cId}>
        <input
          id={cId} name="consent" type="checkbox" value="1" checked={consent}
          onChange={e => { setConsent(e.target.checked); setCErr(""); setSeen(state); }}
          aria-invalid={!!cShown} aria-describedby={cShown ? cErrId : undefined}
        />
        <span>
          J&apos;accepte de recevoir les e-mails de Synaptic au sujet de l&apos;ouverture. Désinscription en un clic,
          détails dans les <Link href="/mentions-legales" className="ul">mentions légales</Link>.
        </span>
      </label>
      {cShown && <div id={cErrId} role="alert" className={s.err}>{cShown}</div>}
      {hero && <p className={s.note}>Application de bureau pour Windows et macOS. Elle lit vos PDF, vos Docx et vos notes Markdown.</p>}
    </form>
  );
}
