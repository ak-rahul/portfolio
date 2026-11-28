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
  /** Steps of how the system works, left to right. Rendered as a small
   *  hairline "Fig." diagram on spotlight cards and in the details dialog. */
  pipeline?: string[];
  /** Shown as one of the large spotlight cards instead of a compact row. */
  featured: boolean;
}
