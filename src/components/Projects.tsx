import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";
import { projectFilterIds, projects, type ProjectFilter } from "../data/projects";
import { useLanguage } from "../i18n/LanguageContext";

export default function Projects() {
  const { copy } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="section projects">
      <div className="container">
        <SectionHead
          index={copy.sections.work.index}
          label={copy.sections.work.label}
          title={
            <>
              {copy.sections.work.titleLead}
              <em>{copy.sections.work.titleAccent}</em>
            </>
          }
          description={copy.sections.work.description}
        />

        <div className="project-filters" role="group" aria-label={copy.sections.work.label}>
          {projectFilterIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              className={`filter-pill ${filter === id ? "is-active" : ""}`}
              onClick={() => setFilter(id)}
            >
              {filter === id && (
                <motion.span
                  layoutId="filter-pill"
                  className="filter-pill-bg"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span className="filter-pill-label">{copy.filters[id]}</span>
              <span className="filter-count">
                {id === "all" ? projects.length : projects.filter((p) => p.category === id).length}
              </span>
            </button>
          ))}
        </div>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="projects-more">
          <a href="https://github.com/mmmohhameddd81-prog" target="_blank" rel="noreferrer" className="btn btn-ghost">
            {copy.projectActions.more}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
