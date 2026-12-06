import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:hidden">
        <motion.div
          className="fixed inset-0 bg-ink/40 dark:bg-black/70 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-hairline bg-surface p-6 sm:p-8 text-ink shadow-xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                <span>{project.type}</span>
                <span>·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <h2
                id="project-modal-title"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-normal tracking-tight text-ink"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">{project.company}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hairline bg-raised text-ink-secondary transition-colors duration-150 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Content */}
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-sm font-medium text-ink mb-2">Overview</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {project.details.overview}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink mb-2.5">Methodology</h3>
              <ol className="space-y-2.5">
                {project.details.methodology.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-hairline bg-raised p-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="font-mono text-xs font-medium text-accent tabular-nums mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink mb-2.5">Key findings</h3>
              <ul className="space-y-2">
                {project.details.keyFindings.map((finding, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.whatItShows && (
              <div className="rounded-lg border border-hairline bg-raised p-3.5 text-sm text-ink-secondary">
                <span className="font-medium text-ink">What it shows: </span>
                {project.whatItShows}
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-ink mb-2">Tools applied</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-hairline bg-raised px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-8 pt-5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90"
            >
              <span>{project.liveLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-lg border border-hairline bg-raised px-5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-page"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default ProjectModal;
