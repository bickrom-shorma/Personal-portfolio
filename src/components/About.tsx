import { useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delayMs={60}>
            <div className="mx-auto max-w-sm lg:mx-0 lg:max-w-md">
              <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5 transition-all duration-300 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-2xl dark:shadow-black/40">
                <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-900">
                  {!photoError ? (
                    <img
                      src={PROFILE.portraitPath}
                      alt="Bickrom Shorma - Software Engineer"
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="block aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex aspect-square w-full flex-col items-center justify-center bg-slate-100 p-8 text-center dark:bg-[#0D1424]">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <User className="h-9 w-9" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                        {PROFILE.name}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <p className="font-mono text-xs font-semibold tracking-widest text-blue-600 dark:text-blue-400">
                  SOFTWARE ENGINEER
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={120}>
            <SectionHeader
              index="01. About"
              title="About Me"
              subtitle="A little introduction about myself"
            />

            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[1.05rem]">
              <p>
                Hello! I&apos;m{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </strong>
                , a Software Engineering student at{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  {PROFILE.education.institution}
                </strong>{' '}
                with a strong passion for technology, software development, and intelligent systems.
              </p>

              <p>
                I enjoy exploring how technology can solve real-world problems and building practical
                applications that combine creativity with technical problem-solving. Through my
                academic journey and personal projects, I have been developing my skills in
                programming, full-stack web development, and machine learning.
              </p>

              <p>
                My technical interests include{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">Python</span>,{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">JavaScript</span>,{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">React.js</span>,{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">Node.js</span>,{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">Express.js</span>,{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">MySQL</span>, and{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Machine Learning
                </span>
                . I enjoy learning new technologies, experimenting with ideas, and continuously
                improving my development skills through hands-on projects.
              </p>

              <p>
                My long-term career goal is to become an{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  AI/ML Engineer
                </strong>{' '}
                and contribute to building intelligent, impactful, and innovative technology
                solutions.
              </p>

              <p>
                I believe in continuous learning, practical experience, and writing clean,
                maintainable code.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-slate-200/80 pt-7 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Name</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Education
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE.education.institution}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Degree</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE.education.degree}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE.location}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Career Interest
                </dt>
                <dd className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  AI/ML Engineering
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
