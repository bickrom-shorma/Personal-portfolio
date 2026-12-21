import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Resume() {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    const checkPdf = async () => {
      try {
        const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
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
  }, []);

  return (
    <section
      id="resume"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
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
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/60 hover:bg-blue-50/80 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:bg-[#11203D] dark:hover:text-white"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open in New Tab</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Bickrom_Shorma_Resume.pdf"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap dark:hover:bg-blue-500"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-10" delayMs={80}>
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/[0.04] transition-colors duration-200 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-2xl dark:shadow-black/40">
            {pdfAvailable ? (
              <iframe
                src={`${PROFILE.resumePath}#view=FitH`}
                title={`${PROFILE.name} Curriculum Vitae`}
                className="block h-[60vh] min-h-[460px] w-full border-0 bg-white sm:h-[72vh] lg:h-[820px]"
              />
            ) : pdfAvailable === null ? (
              <div className="flex h-[360px] w-full items-center justify-center bg-slate-50/70 p-8 dark:bg-[#070C17] sm:h-[420px]">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Loading resume preview...
                </p>
              </div>
            ) : (
              <div className="flex h-[360px] w-full flex-col items-center justify-center bg-slate-50/70 p-8 text-center dark:bg-[#070C17] sm:h-[420px]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-blue-400">
                  <FileText className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Add your resume PDF at <code className="font-mono text-xs text-slate-900 dark:text-slate-200">public/resume.pdf</code> to preview it here.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
