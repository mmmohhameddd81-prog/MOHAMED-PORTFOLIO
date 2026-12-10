import { useRef, type CSSProperties } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Project } from "../data/projects";
import { ArrowUpRight, Github } from "./icons";
import { useFinePointer, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useLanguage } from "../i18n/LanguageContext";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { copy } = useLanguage();
  const projectCopy = copy.projects[project.slug];
  const ref = useRef<HTMLDivElement | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18, mass: 0.4 });

  const interactive = fine && !reduced;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (interactive) {
      rotateY.set((px - 0.5) * 7);
      rotateX.set((0.5 - py) * 7);
    }
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const artStyle = {
    "--a1": project.hue[0],
    "--a2": project.hue[1],
  } as CSSProperties;

  const primaryHref = project.live;
  const primaryLabel = copy.projectActions.live;

  return (
    <motion.div
      ref={ref}
      layout
      className="project-card"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: (index % 2) * 0.08 }}
      style={interactive ? { rotateX: springX, rotateY: springY, transformPerspective: 1100 } : undefined}
    >
      <div className="project-art" data-art={project.art} style={artStyle}>
        <div className="art-grid" />
        <div className="art-glow" />
        <div className="art-shape" />
        <div className="art-ring art-ring-1" />
        <div className="art-ring art-ring-2" />
        <div className="art-scan" />
        <span className="art-index">{String(index + 1).padStart(2, "0")}</span>
        {project.tags[0] && <span className="art-year">{project.tags[0]}</span>}
        <span className="art-cat">{copy.categories[project.category]}</span>
      </div>

      <div className="project-body">
        <div className="project-topline">
          <h3 className="project-name">{projectCopy.name}</h3>
          {primaryHref && (
            <a
              href={primaryHref}
              target="_blank"
              rel="noreferrer"
              className="project-open"
              aria-label={`${primaryLabel}: ${projectCopy.name}`}
            >
              <ArrowUpRight />
            </a>
          )}
        </div>
        <p className="project-tagline">{projectCopy.tagline}</p>
        <p className="project-desc">{projectCopy.description}</p>

        {project.tags.length > 0 && (
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="project-actions">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-action project-action--primary"
            >
              {copy.projectActions.live}
              <ArrowUpRight />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="project-action project-action--secondary"
            >
              <Github />
              {copy.projectActions.github}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
