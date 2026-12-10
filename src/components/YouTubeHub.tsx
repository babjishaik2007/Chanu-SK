import { useState } from 'react';
import { Check, ExternalLink, ListVideo, Play, Youtube } from 'lucide-react';
import {
  DEMO_VIDEOS,
  INTERVIEW_WORKSHOP_PLAYLIST,
  MOCK_INTERVIEW_VIDEOS,
  VideoItem,
  YOUTUBE_CHANNELS,
} from '../data/academyData';

interface YouTubeHubProps {
  onWatchVideo: (video: VideoItem) => void;
}

type VideoTab = 'demos' | 'mocks' | 'workshop';

function VideoThumbnailCard({
  video,
  indexLabel,
  onWatch,
}: {
  video: VideoItem;
  indexLabel: string;
  onWatch: (video: VideoItem) => void;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <div className="group flex flex-col rounded-xl bg-[#122640] border border-white/10 hover:border-[#0070F3]/70 overflow-hidden transition-colors duration-200">
      <button
        type="button"
        onClick={() => onWatch(video)}
        aria-label={`Play ${video.title}`}
        className="relative aspect-video w-full bg-[#081221] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0070F3]"
      >
        {!thumbFailed ? (
          <img
            src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt={video.title}
            referrerPolicy="no-referrer"
            onError={() => setThumbFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br from-[#0B192C] via-[#122640] to-[#0070F3]/30 text-center">
            <Youtube className="w-8 h-8 text-[#F59E0B] mb-2" />
            <span className="text-xs font-semibold text-white/90 line-clamp-2">
              {video.title}
            </span>
          </div>
        )}

        {/* Measured contrast scrim + center play affordance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-[#0B192C]/20 to-transparent flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-[#0070F3] group-hover:bg-[#F59E0B] text-white group-hover:text-[#0B192C] flex items-center justify-center shadow-lg transition-all duration-150 group-hover:scale-105">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>

        <span className="absolute top-2.5 left-3 font-mono text-[11px] font-semibold text-white/90 bg-[#0B192C]/80 px-2 py-0.5 rounded">
          {indexLabel}
        </span>
      </button>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug tracking-wide">
            {video.title}
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {video.subtitle}
          </p>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onWatch(video)}
            className="font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors cursor-pointer"
          >
            Play Inline
          </button>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function YouTubeHub({ onWatchVideo }: YouTubeHubProps) {
  const [activeTab, setActiveTab] = useState<VideoTab>('demos');

  return (
    <section id="youtube-hub" className="py-16 lg:py-24 bg-[#0B192C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#F59E0B] tracking-wide">
              YouTube Learning Hub · 59.5K+ Combined Subscribers
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Two Dedicated SAP Channels in Telugu &amp; English
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Watch real-time SAP S/4HANA demo classes, mock interviews, and implementation
              walkthroughs directly on Chanu SK&apos;s official YouTube channels before enrolling.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-white/15 pt-4 lg:pt-0 lg:pl-8">
            <div>
              <p className="text-2xl font-extrabold text-white tabular-nums">57K+</p>
              <p className="text-xs text-slate-300">Telugu Channel</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#F59E0B] tabular-nums">2.5K+</p>
              <p className="text-xs text-slate-300">English Channel</p>
            </div>
          </div>
        </div>

        {/* Dual-Channel Showcase Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {YOUTUBE_CHANNELS.map((channel) => (
            <div
              key={channel.id}
              className="rounded-2xl bg-[#122640] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Youtube className="w-5 h-5 text-red-500 shrink-0" />
                    <span>{channel.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F59E0B] tabular-nums">
                      {channel.subscribers} Subscribers
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-2xl font-bold text-white tracking-tight">
                  {channel.name}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {channel.description}
                </p>

                <ul className="mt-5 space-y-2.5 pt-5 border-t border-white/10">
                  {channel.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap ${
                    channel.id === 'telugu'
                      ? 'bg-[#0070F3] hover:bg-[#0058C4] text-white'
                      : 'bg-white hover:bg-slate-100 text-[#0B192C]'
                  }`}
                >
                  <span>{channel.ctaLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Video Library: Real Module Demos, Mock Interviews & Workshop */}
        <div className="mt-14 pt-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Featured Demos, Mock Interviews &amp; Workshop Sessions
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Click any session below to watch inline or open directly on YouTube.
              </p>
            </div>

            {/* Interactive Segmented Control Tabs */}
            <div
              role="tablist"
              aria-label="YouTube Video Categories"
              className="inline-flex items-center gap-1 p-1 bg-[#122640] border border-white/10 rounded-xl self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'demos'}
                onClick={() => setActiveTab('demos')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'demos'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Module Demos ({DEMO_VIDEOS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'mocks'}
                onClick={() => setActiveTab('mocks')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'mocks'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Mock Interviews ({MOCK_INTERVIEW_VIDEOS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'workshop'}
                onClick={() => setActiveTab('workshop')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'workshop'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Interview Workshop
              </button>
            </div>
          </div>

          {/* Tab Panel: 7 Module Demo Videos */}
          {activeTab === 'demos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DEMO_VIDEOS.map((video, idx) => (
                <VideoThumbnailCard
                  key={video.id}
                  video={video}
                  indexLabel={`DEMO ${String(idx + 1).padStart(2, '0')}`}
                  onWatch={onWatchVideo}
                />
              ))}
            </div>
          )}

          {/* Tab Panel: 4 Real-Time Mock Interviews */}
          {activeTab === 'mocks' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MOCK_INTERVIEW_VIDEOS.map((video, idx) => (
                <VideoThumbnailCard
                  key={video.id}
                  video={video}
                  indexLabel={`MOCK ${String(idx + 1).padStart(2, '0')}`}
                  onWatch={onWatchVideo}
                />
              ))}
            </div>
          )}

          {/* Tab Panel: Interview Workshop Playlist + Featured Mock Interview */}
          {activeTab === 'workshop' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5">
                <VideoThumbnailCard
                  video={MOCK_INTERVIEW_VIDEOS[0]}
                  indexLabel="WORKSHOP PREVIEW"
                  onWatch={onWatchVideo}
                />
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#122640] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F59E0B]">
                    <ListVideo className="w-4 h-4 shrink-0" />
                    <span>Official YouTube Playlist · Free Access</span>
                  </div>
                  <h4 className="mt-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {INTERVIEW_WORKSHOP_PLAYLIST.title}
                  </h4>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {INTERVIEW_WORKSHOP_PLAYLIST.subtitle}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span>Real-time SAP S/4HANA Finance client scenarios &amp; tickets</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span>Resume structuring &amp; project explanation frameworks</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span>Live Q&amp;A breakdowns from actual mock interviews</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <a
                    href={INTERVIEW_WORKSHOP_PLAYLIST.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors whitespace-nowrap"
                  >
                    <span>Open Interview Workshop Playlist</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
