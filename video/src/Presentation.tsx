import type React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES, type SceneId } from "./timeline";
import { C } from "./theme";
import { Lines } from "./ui/Lines";

// Rempli aux tâches 4 et 5 ; sans composant, la scène retombe sur Lines.
const SCENE_COMPONENTS: Partial<Record<SceneId, React.FC<{ lines: string[] }>>> = {};

export const Presentation = () => (
  <AbsoluteFill style={{ background: C.blanc }}>
    {SCENES.map((sc) => {
      const Scene = SCENE_COMPONENTS[sc.id];
      return (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration}>
          {Scene ? <Scene lines={sc.lines} /> : <Lines lines={sc.lines} />}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
