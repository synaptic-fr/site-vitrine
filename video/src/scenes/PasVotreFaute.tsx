import { Exit } from "../ui/Exit";
import { Lines } from "../ui/Lines";

export const PasVotreFaute = ({ lines }: { lines: string[] }) => (
  <Exit id="pasVotreFaute">
    <Lines lines={lines} strike />
  </Exit>
);
