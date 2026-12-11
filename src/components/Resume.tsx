import { useState } from 'react';
import { Download, Eye, FileText, Info } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Resume() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const checkPdfAvailability = async (): Promise<boolean> => {
    setChecking(true);
    try {
      const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/pdf')) {
        setStatusMessage(null);
        return true;
      }
    } catch {
      // Handled gracefully below
    } finally {
      setChecking(false);
    }
    setStatusMessage(
      'Resume PDF not uploaded yet. Place your real PDF at public/resume.pdf to enable instant viewing and download.'
    );
    return false;
  };

  const handleViewResume = async () => {
    const available = await checkPdfAvailability();
    if (available) {
      window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
    }
  };

  const handleDownloadResume = async () => {
    const available = await checkPdfAvailability();
    if (available) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = 'Bickrom_Shorma_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  return (
    <section
      id="resume"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="07. Resume / CV"
            title="Curriculum Vitae"
            subtitle="Access my academic background, technical stack, and engineering project summary in PDF format."
          />
        </Reveal>

        <Reveal className="mt-12" delayMs={80}>
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120] lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-[#050811]">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-blue-400">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {PROFILE.name} — Curriculum Vitae
                      </h3>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        /public/resume.pdf
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                    PDF
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Degree Program
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                      {PROFILE.education.degree}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      University &amp; CGPA
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                      {PROFILE.education.institution} ·{' '}
                      <span className="font-mono tabular-nums">{PROFILE.education.cgpa}</span>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Primary Focus
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-700 dark:text-slate-300">
                      Full-Stack Web Engineering (React, Node.js, MySQL) &amp; Applied Machine Learning (Python, Scikit-learn, Streamlit)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                View or Download PDF
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Both actions link directly to <code className="font-mono text-xs">/public/resume.pdf</code>{' '}
                and automatically serve your resume file once uploaded.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleViewResume}
                  disabled={checking}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-150 hover:border-blue-500/60 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={checking}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{statusMessage}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
