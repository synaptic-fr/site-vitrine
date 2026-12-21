import type { ReactNode } from "react";
import { C } from "../theme";

export const Card = ({ children, tilt = 0 }: { children: ReactNode; tilt?: number }) => (
  <div
    style={{
      background: C.blanc,
      border: `1px solid ${C.filet}`,
      borderRadius: 14,
      boxShadow: "0 18px 40px rgba(28,25,23,0.10), 0 2px 6px rgba(28,25,23,0.06)",
      overflow: "hidden",
      transform: `rotate(${tilt}deg)`,
    }}
  >
    {children}
  </div>
);
