import type { Copy } from "../i18n/content";

export type ProjectCategory = "web" | "creative" | "open";

export type ProjectSlug = keyof Copy["projects"];

export type Project = {
  slug: ProjectSlug;
  category: ProjectCategory;
  tags: string[];
  hue: [string, string];
  art: "orb" | "rings" | "mesh" | "wave";
  /** Optional: only set when a verified live demo exists. */
  live?: string;
  /** Optional: only set when a verified repository exists. */
  repo?: string;
};

/**
 * Project copy (name, tagline, description, category labels) lives in
 * src/i18n/content.ts so it can follow the active language.
 */
export const projects: Project[] = [
  {
    slug: "koshary-house",
    category: "web",
    tags: ["React", "Vite", "JavaScript", "CSS3"],
    hue: ["#8b5cf6", "#22d3ee"],
    art: "orb",
    live: "https://kosharyhouse.vercel.app/",
    repo: "https://github.com/mmmohhameddd81-prog/KOSHARY-HOUSE",
  },
  {
    slug: "sakany",
    category: "web",
    tags: ["React", "Vite", "Firebase", "CSS3"],
    hue: ["#a78bfa", "#f472b6"],
    art: "rings",
    live: "https://sakany-eight.vercel.app/",
    repo: "https://github.com/mmmohhameddd81-prog/sakany",
  },
  {
    slug: "madcore-fitness",
    category: "creative",
    tags: ["React", "CSS3", "JavaScript"],
    hue: ["#7c3aed", "#34d399"],
    art: "wave",
    live: "https://madcorefitness.vercel.app/#contact",
    repo: "https://github.com/mmmohhameddd81-prog/MADCORE-FITNESS",
  },
  {
    slug: "luxury-motors",
    category: "creative",
    tags: ["React", "CSS3", "JavaScript"],
    hue: ["#c084fc", "#818cf8"],
    art: "mesh",
    live: "https://luxemotors-beta.vercel.app/",
    repo: "https://github.com/mmmohhameddd81-prog/LUXE-MOTORS",
  },
  {
    slug: "novella",
    category: "open",
    tags: ["React", "Vite", "Open Library API", "CSS3"],
    hue: ["#9333ea", "#60a5fa"],
    art: "mesh",
    live: "https://novella-five-phi.vercel.app/",
    repo: "https://github.com/mmmohhameddd81-prog/NOVELLA",
  },
];

export const projectFilterIds = ["all", "web", "creative", "open"] as const;

export type ProjectFilter = (typeof projectFilterIds)[number];
