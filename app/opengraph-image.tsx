import { ImageResponse } from "next/og";

export const alt = "Synaptic, le savoir de vos équipes, relié et sous contrôle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Police par défaut d'ImageResponse : charger Inter ici demanderait d'embarquer le fichier.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 96px", color: "#1C1917" }}>
        <div style={{ fontSize: 34, color: "#57514c", marginBottom: 28 }}>Synaptic</div>
        <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.03em", maxWidth: 900 }}>Le savoir de vos équipes, relié et sous contrôle.</div>
        <div style={{ width: 120, height: 6, background: "#CC7C5E", marginTop: 44, borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
