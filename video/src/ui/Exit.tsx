import type { ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SCENES, type SceneId } from "../timeline";

const FADE = 10; // images de fondu en fin de scène

// Fond la scène entière sur ses dernières images : rien n'est coupé net.
export const Exit = ({ id, children }: { id: SceneId; children: ReactNode }) => {
  const frame = useCurrentFrame();
  const end = SCENES.find((s) => s.id === id)!.duration;
  const opacity = interpolate(frame, [end - FADE, end - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
