import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE, RESUME_CONFIG } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Resume() {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);
  const resumeUrl = RESUME_CONFIG.filePath;
  const downloadName = RESUME_CONFIG.downloadFileName;

  useEffect(() => {
    let active = true;

    const checkPdf = async () => {
      try {
        const res = await fetch(resumeUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!active) return;
        setPdfAvailable(res.ok && contentType.toLowerCase().includes('application/pdf'));
      } catch {
        if (active) setPdfAvailable(false);
      }
    };

    checkPdf();
    return () => {
      active = false;
    };
  }, [resumeUrl]);

  const isReady = pdfAvailable === true;

  return (
    <section
      id="resume"
      className="scroll-mt-16 border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              index="07."
              title="Curriculum Vitae"
              subtitle="View or download my resume."
            />

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isReady ? (
                <>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/60 hover:bg-blue-50/80 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:bg-[#11203D] dark:hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View CV</span>
                  </a>

                  <a
                    href={resumeUrl}
                    download={downloadName}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap dark:hover:bg-blue-500"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="CV PDF will be available once uploaded"
                    className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-5 py-2.5 text-sm font-semibold text-slate-400 whitespace-nowrap dark:border-slate-800 dark:bg-[#0B1120]/70 dark:text-slate-500"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>View CV</span>
                  </button>

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="CV PDF will be available once uploaded"
                    className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-slate-200/70 px-5 py-2.5 text-sm font-semibold text-slate-500 whitespace-nowrap dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-10" delayMs={80}>
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/[0.04] transition-colors duration-200 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-2xl dark:shadow-black/40">
            {isReady ? (
              <iframe
                src={`${resumeUrl}#view=FitH`}
                title={`${PROFILE.name} Curriculum Vitae`}
                className="block h-[60vh] min-h-[460px] w-full border-0 bg-white sm:h-[72vh] lg:h-[820px]"
              />
            ) : pdfAvailable === null ? (
              <div className="flex min-h-[380px] w-full items-center justify-center bg-slate-50/70 p-8 dark:bg-[#070C17] sm:min-h-[440px]">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Checking resume availability...
                </p>
              </div>
            ) : (
              <div className="flex min-h-[380px] w-full items-center justify-center bg-slate-50/70 p-8 dark:bg-[#070C17] sm:min-h-[440px] sm:p-12">
                <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300/90 bg-white/80 px-8 py-12 text-center shadow-xs dark:border-slate-700/80 dark:bg-[#0B1120]/80">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-600/15 bg-blue-50/80 text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400">
                    <FileText className="h-8 w-8" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    Curriculum Vitae Coming Soon
                  </h3>

                  <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    My updated resume PDF will be available to preview and download here once uploaded.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
