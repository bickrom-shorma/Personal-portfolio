import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATES,
  CODING_PROFILES,
  type CertificateItem,
  type CodingProfileItem,
} from '../data/achievements';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function PlatformLogo({ id }: { id: CodingProfileItem['id'] }) {
  switch (id) {
    case 'leetcode':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M13.483 2.5L6.16 9.824a4.5 4.5 0 000 6.364l2.122 2.121a4.5 4.5 0 006.364 0l2.121-2.121"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 13h8"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'codeforces':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="10" width="4.5" height="10" rx="1.2" fill="#F59E0B" />
          <rect x="9.75" y="4" width="4.5" height="16" rx="1.2" fill="#2563EB" />
          <rect x="16.5" y="7.5" width="4.5" height="12.5" rx="1.2" fill="#EF4444" />
        </svg>
      );
    case 'codechef':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 10.5C5.343 10.5 4 9.157 4 7.5S5.343 4.5 7 4.5c.92 0 1.744.415 2.294 1.067A3.5 3.5 0 0112 4a3.5 3.5 0 012.706 1.567A2.99 2.99 0 0117 4.5c1.657 0 3 1.343 3 3s-1.343 3-3 3v5a2.5 2.5 0 01-2.5 2.5h-5A2.5 2.5 0 017 15.5v-5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 13.5l1.5 1.5 3.5-3.5"
            stroke="#2563EB"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Achievements() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="achievements"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05."
            title="Achievements & Certifications"
            subtitle="Recognizing my learning journey, certifications, and competitive programming activities."
          />
        </Reveal>

        {/* Certificates Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATES.map((cert, idx) => {
            const hasFailed = Boolean(failedImages[cert.id]);

            return (
              <Reveal key={cert.id} delayMs={idx * 65} className="flex">
                <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/20 dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View larger certificate for ${cert.title}`}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-slate-200/80 bg-slate-100/80 p-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800/80 dark:bg-[#050811] sm:p-4"
                  >
                    {!hasFailed ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full rounded-lg object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-[#0B1120]">
                        <Award
                          className="h-10 w-10 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <p className="font-display mt-3 text-base font-semibold text-slate-900 dark:text-white">
                          {cert.title}
                        </p>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        <span>{cert.issuer}</span>
                        <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {cert.date}
                        </span>
                      </p>

                      <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open PDF</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Coding Profiles Subsection */}
        <div className="mt-16 border-t border-slate-200/80 pt-14 dark:border-slate-800/80">
          <Reveal>
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.75rem]">
                Coding Profiles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                Competitive programming and algorithmic problem-solving profiles.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CODING_PROFILES.map((profile, idx) => (
              <Reveal key={profile.id} delayMs={idx * 65} className="flex">
                <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:bg-slate-50/50 hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/20 dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-50/80 group-hover:text-blue-700 dark:border-slate-800 dark:bg-[#050811] dark:text-white dark:group-hover:border-blue-400/40 dark:group-hover:bg-[#16213B] dark:group-hover:text-white">
                        <PlatformLogo id={profile.id} />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-bold text-slate-900 transition-colors duration-150 group-hover:text-slate-950 dark:text-white dark:group-hover:text-white">
                          {profile.platform}
                        </h4>
                        <p className="font-mono text-xs text-slate-500 transition-colors duration-150 group-hover:text-slate-600 dark:text-slate-400 dark:group-hover:text-slate-300">
                          @{profile.handle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                    {profile.profileUrl ? (
                      <a
                        href={profile.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2 text-sm font-semibold text-slate-800 transition-all duration-150 hover:border-blue-500/50 hover:bg-blue-50/90 hover:text-blue-700 focus-visible:border-blue-500 focus-visible:bg-blue-50/90 focus-visible:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-100/80 active:text-blue-800 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:bg-[#16213B] dark:hover:text-white dark:focus-visible:border-blue-400 dark:focus-visible:bg-[#16213B] dark:focus-visible:text-white dark:active:bg-[#1E293B] dark:active:text-white"
                      >
                        <span>Visit Profile</span>
                        <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Profile link pending
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Certificate Viewing */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate preview`}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {selectedCert.issuer} <span aria-hidden="true">·</span> {selectedCert.date}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {selectedCert.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:bg-[#16213B] dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100/90 p-4 dark:bg-[#050811] sm:p-6">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
              />
            </div>

            {(selectedCert.verifyUrl || selectedCert.pdfUrl) && (
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-5 py-3.5 dark:border-slate-800">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:bg-blue-50/80 hover:text-blue-700 dark:border-slate-700 dark:bg-[#050811] dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:bg-[#16213B] dark:hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                )}

                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-500"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
