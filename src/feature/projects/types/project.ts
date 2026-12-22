/** A part that floats above the slab. Position and size are in percent of the slab. */
export interface ProjectScreenLift {
  top: number;
  left: number;
  width: number;
  height: number;
  radius?: string;
  /** Without one, the lifted part shows the area of the screenshot it covers. */
  image?: { src: string; alt: string };
}

/** A screenshot staged in 3D instead of shown flat. */
export interface ProjectScreenStage {
  image: { src: string; alt: string; width: number; height: number };
  background: string;
  /** Which way the slab faces at rest. */
  turn: "left" | "right";
  /** Width in percent of the stage. Defaults to 70. */
  slabWidth?: number;
  lift?: ProjectScreenLift;
}

export interface Project {
  /** Opens the section at full width with the playable growth demo. */
  isLead?: boolean;
  /** Shown by default. The rest sit behind "Show more". */
  isHighlighted?: boolean;
  /** Every project except the lead has one. */
  screen?: ProjectScreenStage;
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
