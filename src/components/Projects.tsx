import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#050811] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04. Selected Work"
            title="Featured Projects"
            subtitle="Full-stack web systems and applied machine learning projects built to solve practical problems."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const hasFailed = Boolean(failedImages[project.id]);
            const projectNumber = String(idx + 1).padStart(2, '0');

            return (
              <Reveal key={project.id} delayMs={idx * 80} className="flex">
                <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-blue-400/40 dark:hover:shadow-2xl dark:hover:shadow-black/40">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    aria-label={`Preview visual for ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {!hasFailed ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1221] p-6 text-center">
                        <FolderGit2 className="h-10 w-10 text-blue-400" aria-hidden="true" />
                        <p className="font-display mt-3 text-lg font-semibold text-slate-100">
                          {project.title}
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/75 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050811]/80 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Expand Preview</span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                      <span className="font-mono tabular-nums">PROJECT {projectNumber}</span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Stack
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <li
                            key={`${project.id}-${tech}`}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 whitespace-nowrap dark:border-slate-800 dark:bg-[#050811] dark:text-slate-300"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-slate-800 dark:hover:bg-blue-600"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub Repository</span>
                        <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500/60 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.title} visual preview`}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-blue-400">{previewProject.category}</p>
                <h4 className="font-display text-lg font-bold text-white">
                  {previewProject.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full bg-[#050811]">
              <img
                src={previewProject.imageUrl}
                alt={previewProject.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 px-5 py-4">
              <p className="font-mono text-xs text-slate-300">
                {previewProject.technologies.join(' · ')}
              </p>
              <a
                href={previewProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
