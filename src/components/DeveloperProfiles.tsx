import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DeveloperProfiles() {
  return (
    <section
      id="github"
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="06. GitHub & Developer Profiles"
            title="Code & Professional Presence"
            subtitle="Explore my source repositories, project documentation, and professional network."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delayMs={60} className="flex">
            <article className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0D1424] dark:hover:border-blue-400/40 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-[#070B14] dark:text-white">
                    <Github className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    @{PROFILE.githubHandle}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                  GitHub
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Source code, commit history, and project documentation for my full-stack web applications and
                  Python machine learning experiments, including GovService-BD and Cancer-Prediction-ML.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-slate-800 dark:hover:bg-blue-600"
                >
                  <span>Visit Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={120} className="flex">
            <article className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0D1424] dark:hover:border-blue-400/40 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-blue-400">
                    <Linkedin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {PROFILE.linkedinHandle}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                  LinkedIn
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Academic profile, software engineering focus, and professional updates. Open to connecting with
                  engineers, mentors, and recruiters for internships and collaborative learning.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
                >
                  <span>Visit Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
