import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATES,
  CODING_PROFILES,
  type CertificateItem,
  type CodingProfileItem,
} from '../data/achievements';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const PLATFORM_STYLES: Record<
  CodingProfileItem['id'],
  {
    cardClass: string;
    topBar: string;
    aura: string;
    sheen: string;
    logoFrameHover: string;
    logoFloatClass: string;
    linkHover: string;
    arrowAccent: string;
  }
> = {
  leetcode: {
    cardClass: 'dev-profile-card--leetcode',
    topBar: 'bg-gradient-to-r from-amber-500/0 via-amber-500 to-orange-500/0',
    aura: 'bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.18),transparent_65%)]',
    sheen:
      'bg-gradient-to-r from-transparent via-amber-400/15 to-transparent dark:via-amber-300/10',
    logoFrameHover:
      'group-hover:border-amber-500/50 group-hover:bg-amber-50/85 group-hover:shadow-[0_0_20px_-4px_rgba(245,158,11,0.35)] dark:group-hover:border-amber-400/55 dark:group-hover:bg-[#1E170F] dark:group-hover:shadow-[0_0_22px_-4px_rgba(251,146,60,0.35)]',
    logoFloatClass: 'dev-logo-float-1',
    linkHover:
      'hover:border-amber-500/60 hover:bg-amber-50/90 hover:text-amber-800 focus-visible:border-amber-500 focus-visible:bg-amber-50/90 focus-visible:text-amber-800 active:bg-amber-100/85 active:text-amber-900 dark:hover:border-amber-400/65 dark:hover:bg-[#22190F] dark:hover:text-amber-200 dark:focus-visible:border-amber-400 dark:focus-visible:bg-[#22190F] dark:focus-visible:text-amber-200 dark:active:bg-[#2B2014] dark:active:text-amber-100',
    arrowAccent: 'group-hover/link:text-amber-600 dark:group-hover/link:text-amber-300',
  },
  codeforces: {
    cardClass: 'dev-profile-card--codeforces',
    topBar: 'bg-gradient-to-r from-blue-600/0 via-blue-500 to-sky-400/0',
    aura: 'bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.19),transparent_65%)]',
    sheen:
      'bg-gradient-to-r from-transparent via-blue-400/15 to-transparent dark:via-blue-300/10',
    logoFrameHover:
      'group-hover:border-blue-500/50 group-hover:bg-blue-50/85 group-hover:shadow-[0_0_20px_-4px_rgba(37,99,235,0.35)] dark:group-hover:border-blue-400/55 dark:group-hover:bg-[#111E39] dark:group-hover:shadow-[0_0_22px_-4px_rgba(59,130,246,0.38)]',
    logoFloatClass: 'dev-logo-float-2',
    linkHover:
      'hover:border-blue-500/60 hover:bg-blue-50/90 hover:text-blue-700 focus-visible:border-blue-500 focus-visible:bg-blue-50/90 focus-visible:text-blue-700 active:bg-blue-100/85 active:text-blue-800 dark:hover:border-blue-400/65 dark:hover:bg-[#11203D] dark:hover:text-blue-200 dark:focus-visible:border-blue-400 dark:focus-visible:bg-[#11203D] dark:focus-visible:text-blue-200 dark:active:bg-[#172A4E] dark:active:text-blue-100',
    arrowAccent: 'group-hover/link:text-blue-600 dark:group-hover/link:text-blue-300',
  },
  codechef: {
    cardClass: 'dev-profile-card--codechef',
    topBar: 'bg-gradient-to-r from-red-500/0 via-red-500 to-rose-500/0',
    aura: 'bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.11),transparent_65%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(248,113,113,0.17),transparent_65%)]',
    sheen:
      'bg-gradient-to-r from-transparent via-red-400/15 to-transparent dark:via-red-300/10',
    logoFrameHover:
      'group-hover:border-red-500/50 group-hover:bg-red-50/85 group-hover:shadow-[0_0_20px_-4px_rgba(239,68,68,0.34)] dark:group-hover:border-red-400/55 dark:group-hover:bg-[#261217] dark:group-hover:shadow-[0_0_22px_-4px_rgba(248,113,113,0.34)]',
    logoFloatClass: 'dev-logo-float-3',
    linkHover:
      'hover:border-red-500/60 hover:bg-red-50/90 hover:text-red-700 focus-visible:border-red-500 focus-visible:bg-red-50/90 focus-visible:text-red-700 active:bg-red-100/85 active:text-red-800 dark:hover:border-red-400/65 dark:hover:bg-[#291318] dark:hover:text-red-200 dark:focus-visible:border-red-400 dark:focus-visible:bg-[#291318] dark:focus-visible:text-red-200 dark:active:bg-[#341920] dark:active:text-red-100',
    arrowAccent: 'group-hover/link:text-red-600 dark:group-hover/link:text-red-300',
  },
};

function PlatformLogo({ id }: { id: CodingProfileItem['id'] }) {
  switch (id) {
    case 'leetcode':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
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
          className="h-8 w-8"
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
          className="h-8 w-8"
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
            stroke="#EF4444"
            strokeWidth="1.9"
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
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const profilesRef = useRef<HTMLDivElement | null>(null);
  const [profilesVisible, setProfilesVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const el = profilesRef.current;
    if (!el || profilesVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setProfilesVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [profilesVisible]);

  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedCert]);

  const openCertificate = (cert: CertificateItem) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedCert(cert);
  };

  return (
    <section
      id="achievements"
      className="scroll-mt-16 border-b border-slate-200/80 bg-slate-50/70 py-16 transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1A] sm:py-24 lg:py-28"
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
                    onClick={() => openCertificate(cert)}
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
                        onClick={() => openCertificate(cert)}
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
        <div
          ref={profilesRef}
          className="relative mt-16 border-t border-slate-200/80 pt-14 dark:border-slate-800/80"
        >
          {/* Subtle animated ambient background accents (clipped independently so card shadows never clip) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 top-2 -bottom-6 overflow-hidden sm:-inset-x-6 lg:-inset-x-8"
          >
            <div className="dev-ambient-left absolute top-14 left-4 h-64 w-64 rounded-full bg-amber-400/[0.08] blur-3xl dark:bg-amber-500/[0.09]" />
            <div className="dev-ambient-center absolute bottom-0 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-3xl dark:bg-blue-500/[0.11]" />
            <div className="dev-ambient-right absolute top-16 right-4 h-64 w-64 rounded-full bg-red-400/[0.07] blur-3xl dark:bg-red-500/[0.09]" />
          </div>

          <div
            className={`relative max-w-2xl ${
              profilesVisible ? 'dev-profile-card-enter' : 'dev-profile-card-hidden'
            }`}
          >
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.75rem]">
              Developer Profiles
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Explore my coding profiles and competitive programming journey.
            </p>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CODING_PROFILES.map((profile, idx) => {
              const accent = PLATFORM_STYLES[profile.id];
              const staggerDelay = `${100 + idx * 140}ms`;

              return (
                <div
                  key={profile.id}
                  style={profilesVisible ? { animationDelay: staggerDelay } : undefined}
                  className={`flex ${
                    idx === CODING_PROFILES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
                  } ${
                    profilesVisible ? 'dev-profile-card-enter' : 'dev-profile-card-hidden'
                  }`}
                >
                  <article
                    className={`dev-profile-card ${accent.cardClass} group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 will-change-transform hover:-translate-y-1.5 focus-within:-translate-y-1 active:-translate-y-0.5 sm:p-7`}
                  >
                    {/* Subtle top accent bar */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] scale-x-75 opacity-65 transition-[transform,opacity] duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-100 ${accent.topBar}`}
                    />

                    {/* Subtle corner ambient glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${accent.aura}`}
                    />

                    {/* Diagonal light sheen sweep on hover */}
                    <div
                      aria-hidden="true"
                      className={`dev-profile-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 ${accent.sheen}`}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-900 shadow-xs transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] dark:border-slate-700/80 dark:bg-[#050811] dark:text-white ${accent.logoFrameHover}`}
                        >
                          {/* Outer span scales smoothly on hover; inner span runs continuous gentle float without transform conflict */}
                          <span className="inline-flex transition-transform duration-300 ease-out group-hover:scale-110">
                            <span className={`inline-flex ${accent.logoFloatClass}`}>
                              <PlatformLogo id={profile.id} />
                            </span>
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-500 transition-colors duration-200 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200">
                          @{profile.handle}
                        </span>
                      </div>

                      <h4 className="font-display mt-6 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-slate-950 dark:text-white dark:group-hover:text-white">
                        {profile.platform}
                      </h4>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-slate-700 dark:text-slate-300 dark:group-hover:text-slate-200 sm:text-[0.95rem]">
                        {profile.description}
                      </p>
                    </div>

                    <div className="relative mt-7 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                      {profile.profileUrl ? (
                        <a
                          href={profile.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group/link inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-[transform,border-color,background-color,color,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap dark:border-slate-700/80 dark:bg-[#050811] dark:text-slate-100 ${accent.linkHover}`}
                        >
                          <span>Visit Profile</span>
                          <ArrowUpRight
                            className={`h-4 w-4 shrink-0 opacity-75 transition-[transform,color,opacity] duration-200 ease-out group-hover:translate-x-0.5 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100 ${accent.arrowAccent}`}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Profile link pending
                        </span>
                      )}
                    </div>
                  </article>
                </div>
              );
            })}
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
            ref={modalRef}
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
                ref={closeButtonRef}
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
