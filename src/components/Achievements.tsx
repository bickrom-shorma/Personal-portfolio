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
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 00-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z"
            fill="currentColor"
          />
          <path
            d="M20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
            fill="#FFA116"
          />
        </svg>
      );
    case 'codeforces':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <rect x="2.5" y="9.5" width="4.5" height="11" rx="1.2" fill="#F59E0B" />
          <rect x="9.75" y="3.5" width="4.5" height="17" rx="1.2" fill="#2563EB" />
          <rect x="17" y="7" width="4.5" height="13.5" rx="1.2" fill="#EF4444" />
        </svg>
      );
    case 'codechef':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6.5 11.25C4.567 11.25 3 9.683 3 7.75S4.567 4.25 6.5 4.25c1.105 0 2.09.512 2.732 1.312A4.244 4.244 0 0112 4.5c1.08 0 2.066.403 2.768 1.062A3.49 3.49 0 0117.5 4.25C19.433 4.25 21 5.817 21 7.75s-1.567 3.5-3.5 3.5V16a3 3 0 01-3 3h-5a3 3 0 01-3-3v-4.75z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 15.25h11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M9.5 12.25l1.5 1.25 3.5-2.75"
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

        {/* Developer Profiles Subsection */}
        <div className="mt-16 border-t border-slate-200/80 pt-14 dark:border-slate-800/80">
          <Reveal>
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.75rem]">
                Developer Profiles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                Explore my coding profiles and competitive programming journey.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CODING_PROFILES.map((profile, idx) => (
              <Reveal key={profile.id} delayMs={idx * 65} className="flex">
                <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:bg-slate-50/50 hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/20 dark:hover:border-blue-400/50 dark:hover:bg-[#0F172A] dark:hover:shadow-black/40 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-50/80 group-hover:text-slate-950 dark:border-slate-800 dark:bg-[#050811] dark:text-white dark:group-hover:border-blue-400/40 dark:group-hover:bg-[#16213B] dark:group-hover:text-white">
                        <PlatformLogo id={profile.id} />
                      </div>
                      <span className="font-mono text-xs text-slate-500 transition-colors duration-150 group-hover:text-slate-600 dark:text-slate-400 dark:group-hover:text-slate-300">
                        @{profile.handle}
                      </span>
                    </div>

                    <h4 className="font-display mt-5 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-slate-950 dark:text-white dark:group-hover:text-white">
                      {profile.platform}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 transition-colors duration-150 group-hover:text-slate-700 dark:text-slate-300 dark:group-hover:text-slate-200">
                      {profile.description}
                    </p>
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
