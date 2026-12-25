import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DeveloperProfiles() {
  return (
    <section
      id="github"
      className="scroll-mt-16 border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#050811] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="06."
            title="GitHub &amp; LinkedIn"
            subtitle="Inspect my repositories, commit history, and professional profile across engineering platforms."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delayMs={60} className="flex">
            <article className="group flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-50/80 dark:border-slate-800 dark:bg-[#050811] dark:text-white dark:group-hover:border-blue-400/40 dark:group-hover:bg-[#16213B]">
                    <Github className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 transition-colors duration-150 group-hover:text-slate-600 dark:text-slate-400 dark:group-hover:text-slate-300">
                    @{PROFILE.githubHandle}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                  GitHub
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Browse source code, project architectures, and ongoing software experiments including{' '}
                  <span className="font-medium text-slate-900 dark:text-white">GovService-BD</span>,{' '}
                  <span className="font-medium text-slate-900 dark:text-white">Cancer-Prediction-ML</span>, and{' '}
                  <span className="font-medium text-slate-900 dark:text-white">MindTrack</span>.
                </p>
              </div>

              <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 focus-visible:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-700 whitespace-nowrap shrink-0 dark:bg-slate-800 dark:text-white dark:hover:bg-blue-600 dark:focus-visible:bg-blue-600 dark:active:bg-blue-500"
                >
                  <span>Visit GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={120} className="flex">
            <article className="group flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600 transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-50/80 dark:border-slate-800 dark:bg-[#050811] dark:text-blue-400 dark:group-hover:border-blue-400/40 dark:group-hover:bg-[#16213B]">
                    <Linkedin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 transition-colors duration-150 group-hover:text-slate-600 dark:text-slate-400 dark:group-hover:text-slate-300">
                    {PROFILE.linkedinHandle}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                  LinkedIn
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Connect for software engineering internships, AI/ML research discussions, and academic or
                  professional opportunities.
                </p>
              </div>

              <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-800 whitespace-nowrap shrink-0 dark:hover:bg-blue-500 dark:focus-visible:bg-blue-500 dark:active:bg-blue-600"
                >
                  <span>Visit LinkedIn</span>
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
