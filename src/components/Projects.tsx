import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-slate-200/80 bg-white py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#050811] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04."
            title="Featured Projects"
            subtitle="A selection of projects showcasing my development experience, technical knowledge, and practical problem-solving skills."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              delayMs={idx * 70}
              className={`flex ${idx === PROJECTS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/20 dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40 sm:p-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.375rem]">
                    {project.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[0.95rem]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col">
                  <ul
                    aria-label={`${project.title} technology stack`}
                    className="flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800/80"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={`${project.id}-${tech}`}
                        className="rounded-md border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 whitespace-nowrap dark:border-slate-800 dark:bg-[#050811] dark:text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-all duration-150 hover:border-blue-500/50 hover:bg-blue-50/80 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-100 dark:hover:border-blue-400/50 dark:hover:bg-[#16213B] dark:hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
