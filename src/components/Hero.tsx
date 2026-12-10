import { useState } from 'react';
import { ArrowRight, Award, MessageCircle, PlayCircle, User } from 'lucide-react';
import {
  BRAND_ASSETS,
  JOURNEY_VIDEO,
  VideoItem,
  buildWhatsAppUrl,
} from '../data/academyData';

interface HeroProps {
  onWatchVideo: (video: VideoItem) => void;
}

const PROOF_METRICS = [
  {
    value: '14+ Years',
    label: 'Enterprise SAP Delivery & Corporate Training',
  },
  {
    value: '59.5K+',
    label: 'Combined Telugu (57K+) & English (2.5K+) Subscribers',
  },
  {
    value: '5 Core Tracks',
    label: 'S/4HANA FICO, MM, SD, PS & End-User Workflows',
  },
  {
    value: 'Telugu & English',
    label: 'Project-Driven Live Batches & Real-Time Demos',
  },
];

export function Hero({ onWatchVideo }: HeroProps) {
  const [portraitError, setPortraitError] = useState(false);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hi Chanu Sir, I visited chanusk.in and want details about SAP training.'
  );

  return (
    <section id="top" className="relative bg-white overflow-hidden">
      {/* Subtle architectural background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#F1F5F9]/80 via-[#F8FAFC]/40 to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Clean editorial trust line */}
            <div className="flex items-center gap-3 text-sm font-semibold text-[#0B192C] mb-5">
              <span className="h-0.5 w-8 bg-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>SAP Certified Project Manager</span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="text-[#0070F3]">14+ Years Experience</span>
            </div>

            <h1 className="text-[2.25rem] sm:text-[2.9rem] lg:text-[3.35rem] font-extrabold tracking-tight text-[#0B192C] leading-[1.09] max-w-2xl">
              Master Real-Time SAP Implementation &amp; End-User Workflows with Chanu SK
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Practical, project-driven SAP training in Telugu &amp; English—backed by 14+ years of
              enterprise SAP project delivery, Indian Army discipline, and 59.5K+ YouTube
              subscribers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="#trainings"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B192C] bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#0070F3] hover:text-[#0070F3] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3] focus-visible:ring-offset-2"
              >
                <span>Explore SAP Courses</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Direct Featured Story Trigger */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => onWatchVideo(JOURNEY_VIDEO)}
                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B192C] hover:text-[#0070F3] transition-colors cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 text-[#0070F3] group-hover:scale-105 transition-transform shrink-0" />
                <span>Watch: My Journey from Army to SAP Real-Time Trainer</span>
              </button>
              <span className="text-xs text-slate-500">
                Direct WhatsApp · +91 9014791883
              </span>
            </div>
          </div>

          {/* Right Column: Framed Portrait with SAP Royal Blue Glow & Floating Credential Cards */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[470px] rounded-2xl p-2 bg-gradient-to-br from-[#0070F3]/35 via-[#0B192C]/15 to-[#F59E0B]/30 shadow-[0_24px_60px_-15px_rgba(0,112,243,0.28)]">
              <div className="relative h-full w-full rounded-[12px] overflow-hidden bg-[#0B192C]">
                {!portraitError ? (
                  <img
                    src={BRAND_ASSETS.portrait}
                    alt="Chanu SK — SAP Certified Project Manager and Corporate Trainer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] to-[#122640] text-white p-8 text-center">
                    <User className="w-16 h-16 text-[#0070F3] mb-3" />
                    <p className="text-xl font-bold">Chanu SK</p>
                    <p className="text-sm text-slate-300 mt-1">
                      SAP Certified Project Manager
                    </p>
                  </div>
                )}

                {/* Top Floating Credential Badge */}
                <div className="absolute top-4 left-4 right-4 sm:right-auto bg-[#0B192C]/90 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-lg">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span className="text-xs font-semibold text-white tracking-wide">
                    SAP Certified Project Manager · 14+ Yrs Exp
                  </span>
                </div>

                {/* Bottom Measured Scrim with Achievement Highlights */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/85 to-transparent pt-16 pb-4 px-4">
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/15">
                    <div>
                      <p className="text-sm sm:text-base font-bold text-white tabular-nums">
                        57K+
                      </p>
                      <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                        Telugu Subscribers
                      </p>
                    </div>
                    <div className="border-l border-white/15 pl-2.5">
                      <p className="text-sm sm:text-base font-bold text-white tabular-nums">
                        2.5K+
                      </p>
                      <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                        English Subscribers
                      </p>
                    </div>
                    <div className="border-l border-white/15 pl-2.5">
                      <p className="text-sm sm:text-base font-bold text-[#F59E0B] tabular-nums">
                        5 Tracks
                      </p>
                      <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                        Core SAP Modules
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip */}
      <div className="border-y border-slate-200 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PROOF_METRICS.map((item) => (
              <div key={item.value} className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-[#0B192C] tabular-nums tracking-tight">
                  {item.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm text-slate-600 leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
