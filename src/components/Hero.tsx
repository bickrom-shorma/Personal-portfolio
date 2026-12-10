import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, MapPin, User } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  const [imgError, setImgError] = useState(false);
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
      // Fallback to notice below
    }
    setResumeHint('Resume PDF is not uploaded yet. Place your file at public/resume.pdf to enable direct download.');
    const resumeSection = document.getElementById('resume');
    if (resumeSection) {
      resumeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 py-14 dark:border-slate-800/80 dark:bg-[#070B14] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(37,99,235,0.14),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(59,130,246,0.18),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="animate-hero-in">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Hello, I&apos;m
              </p>
              <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-balance text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>
              <p className="font-display mt-3 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
                {PROFILE.title}
                <span className="mx-2.5 text-slate-400 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-violet-600 dark:text-violet-400">
                  AI &amp; Machine Learning Enthusiast
                </span>
              </p>
            </div>

            <div className="animate-hero-in-delay-1 mt-6 max-w-2xl space-y-3">
              <p className="text-lg font-medium leading-snug text-slate-800 dark:text-slate-200 sm:text-xl">
                {PROFILE.headline}
              </p>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {PROFILE.shortIntro}
              </p>
            </div>

            <div className="animate-hero-in-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500/60 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0D1424] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {resumeHint && (
              <p
                role="status"
                className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-300"
              >
                {resumeHint}
              </p>
            )}

            <div className="animate-hero-in-delay-2 mt-7 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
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
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#0D1424]">
              <div className="relative flex-1 overflow-hidden rounded-xl bg-slate-900 min-h-[340px] sm:min-h-[400px]">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Replaceable portrait placeholder for Bickrom Shorma"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1221] p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-700 bg-slate-800/70 text-slate-300">
                      <User className="h-9 w-9" aria-hidden="true" />
                    </div>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-medium text-blue-300">
                    Portrait Placeholder
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-100">
                    Replace <code className="font-mono text-xs text-blue-200">public/images/profile-placeholder.png</code> with your photograph
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">University</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {PROFILE.education.institution}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Degree</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {PROFILE.education.degree}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Academic Session</p>
            <p className="font-mono tabular-nums mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {PROFILE.education.session}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Current CGPA</p>
            <p className="font-mono tabular-nums mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {PROFILE.education.cgpa} / {PROFILE.education.cgpaScale}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
