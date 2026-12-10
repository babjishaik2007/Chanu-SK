import { useEffect } from 'react';
import { ArrowRight, MessageCircle, PlayCircle, X } from 'lucide-react';
import { SapCourse, VideoItem, buildWhatsAppUrl } from '../data/academyData';

interface SyllabusModalProps {
  course: SapCourse | null;
  onClose: () => void;
  onWatchVideo: (video: VideoItem) => void;
  onEnquireCourse: (courseTitle: string) => void;
}

export function SyllabusModal({
  course,
  onClose,
  onWatchVideo,
  onEnquireCourse,
}: SyllabusModalProps) {
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Chanu Sir, I reviewed the ${course.title} syllabus on chanusk.in. Please share the detailed PDF curriculum, upcoming batch schedule, and fee details.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B192C]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="bg-[#0B192C] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#F59E0B]">
              Track {course.number} · {course.trackType} · {course.languages}
            </p>
            <h3
              id="syllabus-modal-title"
              className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              {course.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
              Ideal for: {course.idealFor}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course topics modal"
            className="w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Curriculum Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <div>
            <h4 className="text-sm font-bold text-[#0B192C] mb-4">
              Detailed Real-Time Curriculum Breakdown
            </h4>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {course.syllabusModules.map((mod, idx) => (
                <div key={mod.moduleName} className="py-4 flex gap-4">
                  <span className="font-mono text-xs font-semibold text-[#0070F3] pt-1 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h5 className="text-sm sm:text-base font-bold text-[#0B192C]">
                      {mod.moduleName}
                    </h5>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {mod.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Demo Videos Inside Modal */}
          {course.demoVideos.length > 0 && (
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-600 mb-2.5">
                Preview Recorded Demo Session{course.demoVideos.length > 1 ? 's' : ''}
              </p>
              <div className="flex flex-wrap gap-2">
                {course.demoVideos.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onWatchVideo(video);
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B192C] bg-white border border-slate-300 hover:border-[#0070F3] hover:text-[#0070F3] rounded-lg transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-[#0070F3] shrink-0" />
                    <span>{video.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer CTAs */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Get Syllabus on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              onEnquireCourse(course.title);
              onClose();
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0058C4] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Book Free Demo Inquiry</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
