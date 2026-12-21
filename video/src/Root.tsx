import { Composition } from "remotion";
import { Presentation } from "./Presentation";
import { FPS, TOTAL } from "./timeline";

export const Root = () => (
  <Composition
    id="SynapticPresentation"
    component={Presentation}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={TOTAL}
  />
);
