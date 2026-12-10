import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0A101D] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01. About Me"
            title="Focused on Software Foundations & Intelligent Systems"
            subtitle="An overview of my academic journey, technical interests, and engineering direction."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300" delayMs={60}>
            <p>
              I am <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE.name}</strong>, a
              Software Engineering undergraduate at <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE.education.institution}</strong> in{' '}
              {PROFILE.location}. Currently pursuing my Bachelor of Science in Software Engineering (Session{' '}
              {PROFILE.education.session}), I focus on building strong fundamentals in programming, data structures,
              database design, and modern web development.
            </p>
            <p>
              Alongside full-stack application development with React, Node.js, Express.js, and MySQL, I have a strong
              interest in <strong className="font-semibold text-slate-900 dark:text-white">Artificial Intelligence and Machine Learning</strong>.
              Working on applied Python projects—such as predictive modeling with Scikit-learn and interactive interfaces
              with Streamlit—has strengthened my curiosity about how data-driven models can solve practical problems.
            </p>
            <p>
              While I am early in my career and actively seeking my first industry internship or entry-level opportunity,
              I approach every project as an opportunity to write cleaner code, learn unfamiliar technologies quickly,
              and grow toward my goal of becoming an <strong className="font-semibold text-slate-900 dark:text-white">AI/ML Engineer</strong>.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delayMs={120}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0D1424] sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Engineering Profile
              </h3>

              <dl className="mt-6 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Role</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.title} &amp; Undergraduate Student
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Primary Interests</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Full-Stack Web Development · Artificial Intelligence · Machine Learning
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Career Goal</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    AI / Machine Learning Engineer
                  </dd>
                </div>

                <div className="py-3.5 last:pb-0">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.location}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
