/** An area of the screenshot that floats above it. Position and size are in percent. */
export interface ProjectScreenLift {
  top: number;
  left: number;
  width: number;
  height: number;
  radius?: string;
}

/** A screenshot staged in 3D instead of shown flat. */
export interface ProjectScreenStage {
  image: { src: string; alt: string; width: number; height: number };
  background: string;
  /** Text colour when the project's text sits on `background`. Defaults to light. */
  ink?: "light" | "dark";
  /** Which way the slab faces at rest. */
  turn: "left" | "right";
  /** Width in percent of the stage. Defaults to 70. */
  slabWidth?: number;
  lift?: ProjectScreenLift;
}

export interface Project {
  /** Opens the section at full width with the playable growth demo. */
  isLead?: boolean;
  /** Shown by default at full width. The rest sit behind "Show more". */
  isHighlighted?: boolean;
  screen?: ProjectScreenStage;
  /** Shows the drawn sensor instead of a screenshot. */
  model?: { background: string };
  /** Small note on the image, like "Demo data". */
  mediaNote?: string;
  label: string;
  title: string;
  description: string;
  stack: string[];
  status: "Live" | "Finished" | "In progress" | "NDA";
  github: string | null;
  demo: string | null;
}
