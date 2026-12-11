import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillItem } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const iconClass = 'h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0';

  switch (iconKey) {
    case 'python':
    case 'c':
    case 'cpp':
    case 'javascript':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'html':
    case 'css':
    case 'react':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'nodejs':
    case 'express':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'mysql':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'ml':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'git':
    case 'github':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'streamlit':
      return <Layers className={iconClass} aria-hidden="true" />;
    default:
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

function CategoryHeaderIcon({ categoryId }: { categoryId: string }) {
  const cls = 'h-5 w-5 text-blue-600 dark:text-blue-400';
  switch (categoryId) {
    case 'programming':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'frontend':
      return <Globe className={cls} aria-hidden="true" />;
    case 'backend':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'ai-ml':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    default:
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03. Technical Skills"
            title="Engineering Toolkit"
            subtitle="Technologies, languages, and developer tools I work with across full-stack software development and machine learning."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 45} className="flex">
              <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-blue-400/40 dark:hover:shadow-black/30">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 transition-colors group-hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#050811]">
                        <CategoryHeaderIcon categoryId={category.id} />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-400 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.id}-${skill.name}`}
                      className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-sm font-medium text-slate-800 transition-colors group-hover:border-slate-300 dark:border-slate-800 dark:bg-[#050811] dark:text-slate-200 dark:group-hover:border-slate-700"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span className="truncate">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
