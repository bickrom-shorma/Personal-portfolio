import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-[#050811]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {PROFILE.title} · {PROFILE.location}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-3 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-slate-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-blue-400 dark:focus-visible:outline-blue-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Navigation
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="rounded-sm transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:hover:text-blue-400 dark:focus-visible:outline-blue-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500/50 hover:bg-blue-50/70 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:bg-[#11203D] dark:hover:text-blue-300 dark:focus-visible:outline-blue-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500/50 hover:bg-blue-50/70 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:bg-[#11203D] dark:hover:text-blue-300 dark:focus-visible:outline-blue-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
