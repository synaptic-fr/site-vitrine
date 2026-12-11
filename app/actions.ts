"use server";

import { redirect } from "next/navigation";
import { subscribe, validate, type WaitlistResult } from "@/lib/waitlist";

export async function joinWaitlist(_prev: WaitlistResult | null, form: FormData): Promise<WaitlistResult> {
  const v = validate({
    email: String(form.get("email") ?? ""),
    ne_pas_remplir: String(form.get("ne_pas_remplir") ?? ""),
    consent: String(form.get("consent") ?? ""),
  });
  if (!v.ok) return v;
  if ("email" in v) {
    const r = await subscribe(v.email, process.env);
    if (!r.ok) return r;
  }
  redirect("/merci");
}
