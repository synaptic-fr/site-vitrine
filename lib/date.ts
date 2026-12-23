const fr = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

export const dateFr = (iso: string) => fr.format(new Date(iso)).replace(/^1 /, "1er ");
