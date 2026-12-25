import { useEffect, useRef, useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const [inView, setInView] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  const textStateClass = inView ? 'about-text-enter' : 'about-text-hidden';

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-slate-50/70 py-20 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-28 lg:py-36"
    >
      {/* Subtle atmospheric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[26rem] w-[36rem] bg-[radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.09),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-12 lg:gap-16 xl:gap-20">
          {/* Left Column — Sophisticated Gallery Portrait Frame */}
          <div className="md:col-span-5">
            <div
              className={`group relative mx-auto w-full max-w-[330px] sm:max-w-[380px] md:mx-0 md:max-w-[430px] ${
                inView ? 'about-image-enter' : 'about-image-hidden'
              }`}
              style={{ animationDelay: '40ms' }}
            >
              {/* Tasteful architectural micro-dot accent behind bottom-left corner */}
              <div
                aria-hidden="true"
                className="about-dot-grid pointer-events-none absolute -bottom-7 -left-7 h-32 w-32 rounded-2xl opacity-75 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)] dark:opacity-65"
              />

              {/* Offset blue architectural backing frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 top-4 left-4 rounded-[1.85rem] border border-blue-600/20 bg-blue-600/[0.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:translate-y-1 dark:border-blue-400/25 dark:bg-blue-500/[0.045] sm:-right-4 sm:-bottom-4 sm:top-5 sm:left-5"
              />

              {/* Corner drafting brackets (subtle geometric accents) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-6 w-6 rounded-tl-xl border-t border-l border-blue-600/45 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 dark:border-blue-400/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -bottom-6 hidden h-6 w-6 rounded-br-xl border-r border-b border-blue-600/35 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 dark:border-blue-400/40 sm:block"
              />

              {/* Primary framed portrait */}
              <div className="about-portrait-frame relative rounded-[1.75rem] border p-3 sm:p-3.5">
                <div className="relative overflow-hidden rounded-[1rem] bg-white ring-1 ring-inset ring-slate-900/[0.06] dark:ring-slate-950/15 sm:rounded-[0.875rem]">
                  {!photoError ? (
                    <img
                      src={PROFILE.portraitPath}
                      alt={`${PROFILE.name} — ${PROFILE.title}`}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="block aspect-square w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.024]"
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

                  {/* Whisper-soft inner bottom vignette for seamless tonal finish */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/[0.07] to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Editorial Heading, Subtitle & Personal Introduction */}
          <div className="text-left md:col-span-7 lg:pl-4 xl:pl-8">
            <div
              className={`flex items-center gap-3 ${textStateClass}`}
              style={{ animationDelay: '90ms' }}
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-blue-600 dark:bg-blue-400"
              />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
                About Me
              </p>
            </div>

            <h2
              className={`font-display mt-4 text-3xl font-bold tracking-[-0.025em] text-balance text-slate-900 dark:text-white sm:text-4xl lg:text-[3.1rem] lg:leading-[1.08] ${textStateClass}`}
              style={{ animationDelay: '160ms' }}
            >
              A Little About Me
            </h2>

            <p
              className={`mt-3.5 text-lg font-normal leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[1.1875rem] ${textStateClass}`}
              style={{ animationDelay: '220ms' }}
            >
              Get to know the person behind the code.
            </p>

            <div
              aria-hidden="true"
              className={`mt-8 h-px w-full max-w-[34rem] bg-gradient-to-r from-blue-600/40 via-slate-200 to-transparent dark:from-blue-400/45 dark:via-slate-800 dark:to-transparent ${textStateClass}`}
              style={{ animationDelay: '270ms' }}
            />

            <div
              className={`mt-8 max-w-[60ch] space-y-6 text-[1.02rem] leading-[1.86] text-slate-600 dark:text-slate-300 sm:text-[1.075rem] ${textStateClass}`}
              style={{ animationDelay: '330ms' }}
            >
              <p>
                Hello! I&apos;m{' '}
                <span className="font-semibold text-slate-900 underline decoration-blue-600/35 decoration-1 underline-offset-4 transition-colors duration-200 dark:text-white dark:decoration-blue-400/45">
                  Bickrom Shorma
                </span>
                , a Software Engineering student with a strong passion for technology and software
                development. I enjoy building practical applications, exploring innovative ideas, and
                solving real-world problems through technology.
              </p>

              <p>
                I believe in continuous learning, creativity, and problem-solving. I&apos;m always
                looking for opportunities to expand my knowledge, improve my abilities, and grow as a{' '}
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Software Engineer
                </span>
                .
              </p>

              <p>
                My long-term goal is to contribute to meaningful technology solutions and build a
                successful career in the software industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
