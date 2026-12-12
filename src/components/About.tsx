import { useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';

export function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Left Column — Profile Photograph */}
          <Reveal className="md:col-span-5" delayMs={60}>
            <div className="relative mx-auto w-full max-w-sm pb-3 pr-3 md:mx-0 md:max-w-md">
              {/* Subtle ambient blue aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.12),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.18),transparent_68%)]"
              />

              {/* Offset blue architectural accent frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 rounded-2xl border border-blue-600/25 bg-blue-600/[0.03] transition-colors duration-200 dark:border-blue-400/25 dark:bg-blue-400/[0.04]"
              />

              {/* Primary framed photograph */}
              <div className="group relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xl shadow-slate-900/[0.06] transition-colors duration-200 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-2xl dark:shadow-black/50">
                <div className="overflow-hidden rounded-xl border border-slate-200/70 bg-white dark:border-slate-800/80">
                  {!photoError ? (
                    <img
                      src={PROFILE.portraitPath}
                      alt="Bickrom Shorma - Software Engineer"
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="block aspect-square w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.018]"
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
            </div>
          </Reveal>

          {/* Right Column — Heading, Subtitle & Introduction */}
          <Reveal className="text-left md:col-span-7" delayMs={140}>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              GET TO KNOW ME
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              About Me
            </h2>

            <p className="mt-3 text-lg font-medium leading-snug text-slate-700 dark:text-slate-300 sm:text-xl">
              A little introduction about myself.
            </p>

            <div aria-hidden="true" className="mt-6 flex items-center gap-2">
              <span className="h-0.5 w-12 rounded-full bg-blue-600 dark:bg-blue-400" />
              <span className="h-px w-28 bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="mt-7 max-w-[64ch] space-y-5 text-base leading-[1.82] text-slate-600 dark:text-slate-300 sm:text-[1.0625rem]">
              <p>
                Hello! I&apos;m{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Bickrom Shorma
                </strong>
                , a Software Engineering student with a strong passion for technology and software
                development. I enjoy building practical applications, exploring innovative ideas, and
                solving real-world problems through technology.
              </p>

              <p>
                I believe in continuous learning, creativity, and problem-solving. I&apos;m always
                looking for opportunities to expand my knowledge, improve my abilities, and grow as a{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Software Engineer
                </strong>
                . My long-term goal is to contribute to meaningful technology solutions and build a
                successful career in the software industry.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
