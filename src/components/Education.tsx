import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const { education } = PROFILE;

  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02. Education"
            title="Academic Background"
            subtitle="Formal undergraduate training in software engineering principles, algorithms, and systems development."
          />
        </Reveal>

        <Reveal className="mt-10" delayMs={80}>
          <div className="relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-300 dark:bg-slate-800 sm:left-4"
            />
            <div
              aria-hidden="true"
              className="absolute top-7 left-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-blue-600 bg-slate-50 dark:border-blue-400 dark:bg-[#070B14] sm:left-2.5"
            />

            <article className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0D1424] dark:hover:border-blue-400/40 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Department of {education.department}</span>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                    {education.institution}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 text-sm text-slate-600 dark:text-slate-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
                    <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {education.session}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Academic Session
                  </p>
                  <p className="font-mono tabular-nums mt-1 text-base font-semibold text-slate-900 dark:text-white">
                    {education.session}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Expected Graduation
                  </p>
                  <p className="font-mono tabular-nums mt-1 text-base font-semibold text-slate-900 dark:text-white">
                    {education.expectedGraduation}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Cumulative GPA
                  </p>
                  <p className="font-mono tabular-nums mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                    {education.cgpa} / {education.cgpaScale}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
