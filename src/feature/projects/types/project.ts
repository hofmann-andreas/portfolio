export interface ProjectImage {
  src: string;
  alt: string;
  /** "cover" fills the frame (screenshots); "contain" keeps the whole picture (photos, drawings). */
  fit: "cover" | "contain";
}

export interface Project {
  /** Shown by default. The rest sit behind "Show more". */
  isHighlighted?: boolean;
  /** Screenshots or photos, shown next to the text. Two images sit side by side. */
  media?: Array<ProjectImage>;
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
