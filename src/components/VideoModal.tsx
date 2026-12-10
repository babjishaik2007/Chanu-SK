import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { VideoItem } from '../data/academyData';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B192C]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#0B192C] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-white truncate">
              {video.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 truncate mt-0.5">
              {video.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        <div className="px-5 py-3.5 bg-[#0B192C] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Official Chanu SK YouTube Training Session
          </span>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors"
          >
            <span>Open directly on YouTube</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
