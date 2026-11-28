export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  /** Live demo / hosted app; shown as a "Live" link when present. */
  demo?: string;
  pypi?: string;
  /** Shown as one of the large spotlight cards instead of a compact row. */
  featured: boolean;
}
