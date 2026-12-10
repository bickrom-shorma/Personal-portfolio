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
      'No resume PDF is uploaded yet. Add your PDF at public/resume.pdf and both buttons will open and download it automatically.'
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
      className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0A101D] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="07. Resume / CV"
            title="Curriculum Vitae"
            subtitle="Ready for internship applications and software engineering recruitment reviews."
          />
        </Reveal>

        <Reveal className="mt-10" delayMs={80}>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0D1424] sm:p-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-blue-400">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {PROFILE.name} — Resume (PDF)
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {PROFILE.education.degree} · {PROFILE.education.institution} ({PROFILE.education.session})
                  </p>
                  <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    Configured path: /public/resume.pdf
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleViewResume}
                  disabled={checking}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500/60 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#070B14] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={checking}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{statusMessage}</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
