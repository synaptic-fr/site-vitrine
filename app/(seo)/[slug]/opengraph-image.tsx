import { ImageResponse } from "next/og";
import { getSeoPage } from "@/content/seo";

export const alt = "Synaptic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;
export { generateStaticParams } from "./page";

// Même rendu que app/opengraph-image.tsx, avec le h1 de la page.
export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const h1 = getSeoPage((await params).slug)?.h1 ?? "Synaptic";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 96px", color: "#1C1917" }}>
        <div style={{ fontSize: 34, color: "#57514c", marginBottom: 28 }}>Synaptic</div>
        <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.03em", maxWidth: 960 }}>{h1}</div>
        <div style={{ width: 120, height: 6, background: "#CC7C5E", marginTop: 44, borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
