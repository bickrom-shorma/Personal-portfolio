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
    case 'languages':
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
      className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0A101D] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03. Technical Skills"
            title="Core Technologies & Tools"
            subtitle="Organized by engineering domain across programming languages, full-stack web development, databases, and machine learning."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 45} className="flex">
              <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors duration-150 hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0D1424] dark:hover:border-blue-400/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070B14]">
                    <CategoryHeaderIcon categoryId={category.id} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                <ul className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.id}-${skill.name}`}
                      className="flex items-center gap-2.5 rounded-lg border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-[#070B14] dark:text-slate-200"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span className="truncate">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
