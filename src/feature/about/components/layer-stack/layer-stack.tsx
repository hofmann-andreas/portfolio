import { CSSProperties } from "react";

import { InterfaceArt, LoginArt, ReleasesArt, TestsArt } from "./layer-art";

/** Only current work, from what visitors see down to how it gets to them. */
const layers = [
  { name: "Interface", tech: "Next.js, React", Art: InterfaceArt },
  { name: "Login", tech: "2FA, OAuth2", Art: LoginArt },
  { name: "Tests", tech: "Playwright, Jest", Art: TestsArt },
  { name: "Releases", tech: "ArgoCD", Art: ReleasesArt },
];

/** The layers of the job as plates that spread apart next to their names. */
export function LayerStack() {
  return (
    <ol className="layer-stack" aria-label="What I work on today">
      {layers.map(({ name, tech, Art }, index) => (
        <li key={name} className="layer" style={{ "--index": index } as CSSProperties}>
          <div aria-hidden="true" className="layer-slot">
            <div className="layer-plate">
              <Art />
            </div>
          </div>
          <div className="layer-label">
            <p className="layer-name leading-snug font-medium md:text-lg">{name}</p>
            <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{tech}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
