import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const RELEVANT_COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Object-Oriented Programming',
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Networks',
] as const;

export function Education() {
  const { education } = PROFILE;

  return (
    <section
      id="education"
      className="scroll-mt-16 border-b border-slate-200/80 bg-white py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#050811] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeader
              index="02. Education"
              title="Academic Foundation"
              subtitle="Building a rigorous software engineering background through structured computer science and applied systems coursework."
            />
          </Reveal>

          <Reveal className="lg:col-span-8" delayMs={80}>
            <div className="relative space-y-10 pl-6 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute top-8 bottom-4 left-2 w-px bg-slate-200 dark:bg-slate-800 sm:left-3.5"
              />

              {/* Education */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-8 -left-[1.375rem] h-3.5 w-3.5 rounded-full border-2 border-blue-600 bg-white dark:border-blue-400 dark:bg-[#050811] sm:-left-[2.0625rem]"
                />

                <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:border-blue-500/40 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-blue-400/45 dark:hover:bg-[#0F172A] sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800/80 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
                        <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Department of {education.department}</span>
                      </div>
                      <h3 className="font-display mt-2.5 text-2xl font-bold text-slate-900 dark:text-white sm:text-[1.7rem]">
                        {education.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                        {education.institution}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-sm text-slate-600 dark:text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        {education.session}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Academic Period
                      </dt>
                      <dd className="font-mono tabular-nums mt-1.5 text-lg font-semibold text-slate-900 dark:text-white">
                        {education.session}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Expected Graduation
                      </dt>
                      <dd className="font-mono tabular-nums mt-1.5 text-lg font-semibold text-slate-900 dark:text-white">
                        {education.expectedGraduation}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Current CGPA
                      </dt>
                      <dd className="font-mono tabular-nums mt-1.5 text-lg font-semibold text-blue-600 dark:text-blue-400">
                        {education.cgpa}{' '}
                        <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                          / {education.cgpaScale}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </article>
              </div>

              {/* Relevant Coursework */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[1.25rem] h-2.5 w-2.5 rounded-full border-2 border-blue-600/70 bg-white dark:border-blue-400/70 dark:bg-[#050811] sm:-left-[1.9375rem]"
                />

                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Relevant Coursework
                  </h3>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {RELEVANT_COURSEWORK.map((course, idx) => (
                    <li
                      key={course}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white hover:text-slate-900 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:border-blue-400/45 dark:hover:bg-[#0F172A] dark:hover:text-white"
                    >
                      <span className="font-mono tabular-nums mt-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                        0{idx + 1}
                      </span>
                      <span className="leading-snug">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
