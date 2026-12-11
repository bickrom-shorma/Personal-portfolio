import { useState } from 'react';
import { Award, BookOpen, Code, ExternalLink, Laptop, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_CATEGORIES,
  type AchievementCategory,
} from '../data/achievements';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CATEGORY_META: Record<
  AchievementCategory,
  { label: string; description: string; icon: typeof Award }
> = {
  Certifications: {
    label: 'Certifications',
    description: 'Verified technical courses and specializations in software & AI/ML.',
    icon: Award,
  },
  Academic: {
    label: 'Academic',
    description: 'University honors, academic recognition, and scholarly milestones.',
    icon: BookOpen,
  },
  Programming: {
    label: 'Programming',
    description: 'Competitive programming contests and algorithmic problem-solving records.',
    icon: Code,
  },
  Hackathons: {
    label: 'Hackathons',
    description: 'Collaborative engineering sprints and prototype competitions.',
    icon: Trophy,
  },
  Workshops: {
    label: 'Workshops',
    description: 'Hands-on technical seminars, bootcamps, and developer sessions.',
    icon: Laptop,
  },
};

export function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AchievementCategory>('All');

  const filteredAchievements =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="achievements"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05. Achievements & Certifications"
            title="Credentials & Milestones"
            subtitle="Verified certifications, academic recognition, competitive programming records, hackathons, and workshops."
          />
        </Reveal>

        {ACHIEVEMENTS.length > 0 ? (
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Filter achievements by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              {(['All', ...ACHIEVEMENT_CATEGORIES] as const).map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredAchievements.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
                >
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {item.category} <span aria-hidden="true">·</span> {item.date}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item.issuerOrEvent}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.summary}
                  </p>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        ) : (
          <Reveal className="mt-10" delayMs={80}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120] sm:p-8">
              <div className="max-w-2xl">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Upcoming Credentials &amp; Milestones
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  More achievements and certifications will be added as I continue my learning journey.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-7 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-5">
                {ACHIEVEMENT_CATEGORIES.map((category) => {
                  const meta = CATEGORY_META[category];
                  const Icon = meta.icon;
                  return (
                    <div key={category} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                        <span>{meta.label}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {meta.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
