import {
  Atom,
  BarChart3,
  Binary,
  BookOpen,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  LineChart,
  Network,
  Palette,
  PieChart,
  Rocket,
  Send,
  Server,
  Settings2,
  Table2,
  Terminal,
  Webhook,
  Wrench,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillIconKey } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function SkillIcon({ iconKey }: { iconKey: SkillIconKey }) {
  const iconClass =
    'h-3.5 w-3.5 shrink-0 text-blue-600 transition-colors duration-150 group-hover/item:text-blue-700 dark:text-blue-400 dark:group-hover/item:text-blue-300';

  switch (iconKey) {
    case 'c':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'cpp':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'python':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'java':
      return <Braces className={iconClass} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case 'css':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={iconClass} aria-hidden="true" />;
    case 'react':
      return <Atom className={iconClass} aria-hidden="true" />;
    case 'bootstrap':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'fastapi':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'flask':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'express':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'rest-api':
      return <Webhook className={iconClass} aria-hidden="true" />;
    case 'mysql':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'mongodb':
      return <HardDrive className={iconClass} aria-hidden="true" />;
    case 'ml':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'dl':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'scikit-learn':
      return <LineChart className={iconClass} aria-hidden="true" />;
    case 'pytorch':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'pandas':
      return <Table2 className={iconClass} aria-hidden="true" />;
    case 'numpy':
      return <Binary className={iconClass} aria-hidden="true" />;
    case 'matplotlib':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'seaborn':
      return <PieChart className={iconClass} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'github':
      return <Github className={iconClass} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'jupyter':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'colab':
      return <Cloud className={iconClass} aria-hidden="true" />;
    case 'postman':
      return <Send className={iconClass} aria-hidden="true" />;
    case 'mysql-workbench':
      return <Settings2 className={iconClass} aria-hidden="true" />;
    case 'streamlit':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'render':
      return <Rocket className={iconClass} aria-hidden="true" />;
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
      className="scroll-mt-16 border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03."
            title="Technical Skills"
            subtitle="Technologies and tools I use to build applications, explore intelligent systems, and solve technical problems."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 45} className="flex">
              <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/20 dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-50/70 dark:border-slate-800 dark:bg-[#050811] dark:group-hover:border-blue-400/35 dark:group-hover:bg-[#16213B]">
                        <CategoryHeaderIcon categoryId={category.id} />
                      </div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono tabular-nums pt-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>

                <ul
                  aria-label={`${category.title} skills`}
                  className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800/80"
                >
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.id}-${skill.name}`}
                      className="group/item inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50/80 px-3 py-2 text-[13px] font-medium text-slate-800 transition-all duration-150 hover:border-blue-500/50 hover:bg-blue-50/80 hover:text-blue-700 dark:border-slate-800 dark:bg-[#050811] dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:bg-[#16213B] dark:hover:text-white"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span className="whitespace-nowrap">{skill.name}</span>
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
