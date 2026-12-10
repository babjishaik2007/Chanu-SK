import { BookOpen, Check, MessageCircle, PlayCircle } from 'lucide-react';
import {
  SAP_COURSES,
  SapCourse,
  VideoItem,
  buildWhatsAppUrl,
} from '../data/academyData';

interface CoursesSectionProps {
  onSelectCourseSyllabus: (course: SapCourse) => void;
  onWatchVideo: (video: VideoItem) => void;
}

export function CoursesSection({
  onSelectCourseSyllabus,
  onWatchVideo,
}: CoursesSectionProps) {
  return (
    <section id="trainings" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0070F3]">
            SAP Training Programs · Telugu &amp; English Batches
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C]">
            5 Real-Time SAP Tracks Built Around Enterprise Project Delivery
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Explore full curriculum breakdowns, watch live recorded demo sessions for every track,
            or request the latest syllabus and batch timings directly on WhatsApp.
          </p>
        </div>

        {/* 5 Structured Cards in Balanced 6-Col Asymmetric Grid (2 + 3) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SAP_COURSES.map((course, idx) => {
            const spanClass =
              idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';

            const syllabusWaUrl = buildWhatsAppUrl(
              `Hi Chanu Sir, I visited chanusk.in and would like to get the complete syllabus and upcoming batch details for ${course.title}.`
            );

            return (
              <article
                key={course.id}
                id={`course-${course.id}`}
                className={`${spanClass} flex flex-col justify-between rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0070F3]/50 transition-colors duration-200 p-6 sm:p-7`}
              >
                <div>
                  {/* Quiet Unboxed Editorial Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="font-mono font-semibold text-[#0070F3] tabular-nums">
                      {course.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.trackType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.languages}</span>
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#0B192C] tracking-tight">
                    {course.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {course.summary}
                  </p>

                  {/* Core Topics Preview */}
                  <ul className="mt-5 space-y-2.5 pt-5 border-t border-slate-200/80">
                    {course.highlights.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Linked Real Demo Video(s) */}
                  {course.demoVideos.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-200/80">
                      <p className="text-xs font-semibold text-slate-500 mb-2">
                        Watch Free Demo Class
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {course.demoVideos.map((video) => (
                          <button
                            key={video.id}
                            type="button"
                            onClick={() => onWatchVideo(video)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#0070F3] bg-white border border-slate-200 hover:border-[#0070F3]/40 rounded-lg px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <PlayCircle className="w-3.5 h-3.5 text-[#0070F3] shrink-0" />
                            <span>
                              {video.title.replace('SAP S/4HANA ', '').replace('SAP End-User ', '')}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectCourseSyllabus(course)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B192C] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#0070F3] shrink-0" />
                    <span>View Course Topics</span>
                  </button>
                  <a
                    href={syllabusWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Get Syllabus on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
