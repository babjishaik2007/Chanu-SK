import { useState } from 'react';
import { Expand, Play, ShieldCheck } from 'lucide-react';
import {
  BRAND_ASSETS,
  GALLERY_ITEMS,
  GalleryItem,
  JOURNEY_VIDEO,
  VideoItem,
} from '../data/academyData';

interface AboutAndGalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
  onWatchVideo: (video: VideoItem) => void;
}

const MENTOR_PILLARS = [
  {
    number: '01',
    title: 'Real-Time Implementation Depth',
    description:
      'Every batch mirrors live enterprise blueprints—covering configuration rationale, business partner workflows, integration errors, and month-end closing rather than textbook slides.',
  },
  {
    number: '02',
    title: 'Dual-Language Accessibility (Telugu & English)',
    description:
      'Complex S/4HANA architecture and accounting flows taught clearly in Telugu and English so fresh graduates and working professionals build genuine conceptual mastery.',
  },
  {
    number: '03',
    title: 'Mock Interviews & Career Transition Support',
    description:
      'Structured interview workshops, real-time client ticket simulations, and recorded mock interviews designed to prepare candidates for MNC SAP roles.',
  },
];

export function AboutAndGallery({
  onOpenLightbox,
  onWatchVideo,
}: AboutAndGalleryProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const markBroken = (id: string) =>
    setBrokenImages((prev) => ({ ...prev, [id]: true }));

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Chanu SK Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#0070F3] tracking-wide">
              About Chanu SK · Chanu SK Info Tech
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C] leading-tight">
              From Indian Army Discipline to 14+ Years of Enterprise SAP Leadership
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              Chanu SK is an <strong className="font-semibold text-[#0B192C]">SAP Certified Project Manager</strong>{' '}
              and corporate trainer with over 14 years of hands-on implementation, support, and
              mentoring experience across SAP S/4HANA FICO, MM, SD, PS, and End-User ERP processes.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Drawing from his journey transitioning from the Indian Army into enterprise SAP
              consulting, Chanu built <strong className="font-semibold text-[#0B192C]">Chanu SK Info Tech</strong>{' '}
              to bridge the gap between academic theory and what global clients actually expect on
              live SAP projects.
            </p>

            {/* Editorial Numbered Pillars */}
            <div className="mt-8 space-y-6 pt-6 border-t border-slate-200">
              {MENTOR_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex gap-4">
                  <span className="font-mono text-sm font-semibold text-[#0070F3] pt-0.5 tabular-nums shrink-0">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0B192C]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Media Column: Studio Desk Feature + Army-to-SAP Journey Video */}
          <div className="lg:col-span-6 space-y-6">
            <button
              type="button"
              onClick={() => onOpenLightbox(GALLERY_ITEMS[0])}
              className="group block w-full text-left rounded-2xl overflow-hidden bg-[#0B192C] border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3] cursor-pointer"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-[#0B192C]">
                {!brokenImages['about-studio'] ? (
                  <img
                    src={BRAND_ASSETS.studio}
                    alt="Chanu SK at his SAP training desk with S/4HANA, FICO, MM, SD, and PS manuals"
                    referrerPolicy="no-referrer"
                    onError={() => markBroken('about-studio')}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white p-6">
                    <span className="font-semibold">Chanu SK Info Tech Studio</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#F59E0B]">
                      Chanu SK Info Tech Studio
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      SAP S/4HANA · FICO · MM · SD · PS Curriculum Desk
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm text-white group-hover:bg-[#0070F3] transition-colors shrink-0">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>

            {/* Featured Journey Story Video Banner */}
            <div className="rounded-2xl bg-[#0B192C] text-white p-6 border border-[#0B192C] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F59E0B]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Featured Mentor Story · YouTube</span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {JOURNEY_VIDEO.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {JOURNEY_VIDEO.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onWatchVideo(JOURNEY_VIDEO)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B192C] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Training Glimpses & Milestones Gallery */}
        <div id="gallery" className="mt-20 pt-16 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#0070F3]">
                Real Credibility · Click Any Photo to Enlarge
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C]">
                Training Glimpses &amp; Milestones
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Inside the Chanu SK Info Tech training studio—featuring SAP curriculum resources,
              YouTube creator milestones, and direct mentor sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Primary Landscape Studio Photo */}
            <button
              type="button"
              onClick={() => onOpenLightbox(GALLERY_ITEMS[0])}
              className="group md:col-span-7 relative rounded-2xl overflow-hidden bg-white border border-slate-200 text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3] cursor-pointer"
            >
              <div className="relative aspect-16/10 md:aspect-auto md:flex-1 min-h-[280px] overflow-hidden bg-[#0B192C]">
                {!brokenImages[GALLERY_ITEMS[0].id] ? (
                  <img
                    src={GALLERY_ITEMS[0].src}
                    alt={GALLERY_ITEMS[0].title}
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(GALLERY_ITEMS[0].id)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    {GALLERY_ITEMS[0].title}
                  </div>
                )}
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#0B192C]/75 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#0070F3] transition-colors">
                  <Expand className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5 bg-white">
                <p className="text-xs font-medium text-slate-500">
                  {GALLERY_ITEMS[0].category} · YouTube Creator Milestone
                </p>
                <h3 className="mt-1 text-base font-bold text-[#0B192C]">
                  {GALLERY_ITEMS[0].title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {GALLERY_ITEMS[0].caption}
                </p>
              </div>
            </button>

            {/* Portrait Studio Photo */}
            <button
              type="button"
              onClick={() => onOpenLightbox(GALLERY_ITEMS[1])}
              className="group md:col-span-5 relative rounded-2xl overflow-hidden bg-white border border-slate-200 text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3] cursor-pointer"
            >
              <div className="relative aspect-4/3 md:aspect-auto md:flex-1 min-h-[280px] overflow-hidden bg-[#0B192C]">
                {!brokenImages[GALLERY_ITEMS[1].id] ? (
                  <img
                    src={GALLERY_ITEMS[1].src}
                    alt={GALLERY_ITEMS[1].title}
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(GALLERY_ITEMS[1].id)}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    {GALLERY_ITEMS[1].title}
                  </div>
                )}
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#0B192C]/75 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#0070F3] transition-colors">
                  <Expand className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5 bg-white">
                <p className="text-xs font-medium text-slate-500">
                  {GALLERY_ITEMS[1].category} · 14+ Years SAP Delivery
                </p>
                <h3 className="mt-1 text-base font-bold text-[#0B192C]">
                  {GALLERY_ITEMS[1].title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {GALLERY_ITEMS[1].caption}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
