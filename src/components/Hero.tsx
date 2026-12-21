import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  const [resumeHint, setResumeHint] = useState<string | null>(null);

  const handleResumeDownload = async () => {
    try {
      const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/pdf')) {
        setResumeHint(null);
        const link = document.createElement('a');
        link.href = PROFILE.resumePath;
        link.download = 'Bickrom_Shorma_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fallback handled below
    }
    setResumeHint(
      'Resume PDF not uploaded yet — place your file at public/resume.pdf to enable direct download.'
    );
    const resumeSection = document.getElementById('resume');
    if (resumeSection) {
      resumeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[78vh] items-center overflow-hidden border-b border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-[#050811] sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_35%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-96 w-[52rem] bg-[radial-gradient(ellipse_at_left,rgba(37,99,235,0.14),rgba(124,58,237,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_left,rgba(59,130,246,0.18),rgba(139,92,246,0.09),transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <p className="animate-hero-in font-mono text-xs font-semibold tracking-[0.18em] text-blue-600 dark:text-blue-400 sm:text-[0.8125rem]">
            {PROFILE.heroKicker}
          </p>

          <h1 className="animate-hero-in-delay-1 font-display mt-5 text-5xl font-bold tracking-[-0.03em] text-balance text-slate-900 dark:text-white sm:text-6xl lg:text-[5rem] lg:leading-[1.02]">
            {PROFILE.title}
          </h1>

          <p className="animate-hero-in-delay-1 font-display mt-5 max-w-2xl text-2xl font-semibold leading-[1.25] tracking-[-0.015em] text-balance text-slate-800 dark:text-slate-100 sm:text-[1.75rem]">
            {PROFILE.heroSupporting}
          </p>

          <p className="animate-hero-in-delay-2 mt-6 max-w-[62ch] text-base leading-[1.78] text-slate-600 dark:text-slate-300 sm:text-[1.0625rem]">
            {PROFILE.heroDescription}
          </p>

          <div className="animate-hero-in-delay-2 mt-9 flex flex-wrap items-center justify-start gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>

          {resumeHint && (
            <p
              role="status"
              className="mt-4 text-xs font-medium text-amber-700 dark:text-amber-300"
            >
              {resumeHint}
            </p>
          )}

          <div className="animate-hero-in-delay-3 mt-11 flex max-w-md flex-wrap items-center justify-start gap-x-8 gap-y-3 border-t border-slate-200/80 pt-7 text-sm font-medium text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
