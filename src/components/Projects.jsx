import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../gsapConfig";
import { projects } from "../data/content";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-8 "
      onClick={onClose}
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      {/* panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-cream w-full max-w-3xl max-h-[85vh] overflow-y-auto scrollbar-hide rounded-2xl shadow-xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-ink text-cream hover:bg-gold hover:text-ink transition-colors"
        >
          ✕
        </button>

        <div className="mt-9 p-8 sm:p-10">
          <div className="flex items-center justify-between text-xs text-ink-soft mb-6">
            <span>{project.id}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-display text-3xl font-semibold tracking-tight mb-2">
            {project.title}
          </h3>
          <p className="text-xs uppercase tracking-wide text-ink-soft mb-6">
            {project.category}
          </p>

          <p className="text-ink-soft leading-relaxed mb-8">
            {project.description}
          </p>

          {Array.isArray(project.stack) && project.stack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full border border-line text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {Array.isArray(project.screenshots) &&
            project.screenshots.length > 0 && (
              <div className="grid gap-4 mb-8">
                {project.screenshots.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full rounded-lg border border-line"
                  />
                ))}
              </div>
            )}

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink hover:gap-3 transition-all"
            >
              Visit live project <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const scope = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useGSAP(
    () => {
      gsap.from("[data-project-card]", {
        opacity: 0,
        y: 32,
        duration: 1.4,
        ease: "power3.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: scope.current,
          start: "top 70%",
        },
      });
    },
    { scope },
  );

  return (
    <section
      id="projects"
      ref={scope}
      className="px-6 md:px-10 py-28 max-w-6xl mx-auto"
    >
      <div className="flex items-end justify-between mb-14">
        <div>
          <span className="text-sm text-ink-soft tracking-wide">
            03 — Selected work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-4">
            Projects
          </h2>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-px bg-line">
        {projects.map((project) => (
          <article
            data-project-card
            key={project.id}
            className="group bg-cream p-8 sm:p-10 hover:bg-cream-dim transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-ink-soft mb-8">
              <span>{project.id}</span>
              <span>{project.year}</span>
            </div>

            <h3 className="font-display text-2xl font-semibold tracking-tight mb-2 group-hover:text-gold transition-colors">
              {project.title}
            </h3>
            <p className="text-xs uppercase tracking-wide text-ink-soft mb-4">
              {project.category}
            </p>
            <p className="text-ink-soft leading-relaxed text-sm max-w-sm">
              {project.description}
            </p>

            <button
              onClick={() => setActiveProject(project)}
              className="inline-flex items-center gap-2 text-sm mt-6 text-ink group-hover:gap-3 transition-all"
            >
              View project <span aria-hidden="true">↗</span>
            </button>
          </article>
        ))}
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
