// Source unique des textes à l'écran et du minutage (30 i/s, 56 s).
export const FPS = 30;

export type SceneId =
  | "accroche"
  | "probleme"
  | "pasVotreFaute"
  | "risque"
  | "bascule"
  | "graphe"
  | "agents"
  | "controle"
  | "axo"
  | "cta";

export type Scene = { id: SceneId; from: number; duration: number; lines: string[] };

// Textes dupliqués dans lib/seo.ts (VIDEO_LINES) du site : à garder synchronisés.
// Durées en secondes, converties en images.
const DEFS: { id: SceneId; seconds: number; lines: string[] }[] = [
  { id: "accroche", seconds: 6, lines: ["Le savoir de votre équipe est partout."] },
  { id: "probleme", seconds: 6, lines: ["Sauf là où vous le cherchez."] },
  { id: "pasVotreFaute", seconds: 4, lines: ["Le drive.", "Le wiki.", "La mémoire de Paul."] },
  { id: "risque", seconds: 4, lines: ["Et l'IA en ligne ?", "Vous ne savez pas ce qui part."] },
  { id: "bascule", seconds: 4, lines: ["C'est pour ça que nous construisons Synaptic."] },
  { id: "graphe", seconds: 8, lines: ["Vos documents forment un graphe.", "Sur vos postes."] },
  { id: "agents", seconds: 10, lines: ["Des agents IA y travaillent.", "Chaque réponse montre ses sources."] },
  {
    id: "controle",
    seconds: 6,
    lines: ["Votre vault reste sur vos postes.", "Votre clé dans le trousseau.", "Le coût affiché à chaque réponse."],
  },
  { id: "axo", seconds: 4, lines: ["Une question sur l'application ?", "Axo vous guide."] },
  { id: "cta", seconds: 4, lines: ["Rejoignez la liste d'attente."] },
];

let cursor = 0;
export const SCENES: Scene[] = DEFS.map(({ id, seconds, lines }) => {
  const scene = { id, from: cursor, duration: seconds * FPS, lines };
  cursor += scene.duration;
  return scene;
});

export const TOTAL: number = SCENES.reduce((sum, sc) => sum + sc.duration, 0);
