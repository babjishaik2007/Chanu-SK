import { useState } from 'react';
import { ExternalLink, MessageCircle, Youtube } from 'lucide-react';
import {
  BRAND_ASSETS,
  CONTACT,
  INTERVIEW_WORKSHOP_PLAYLIST,
  SAP_COURSES,
  SapCourse,
  YOUTUBE_CHANNELS,
  buildWhatsAppUrl,
} from '../data/academyData';

interface FooterProps {
  onSelectCourseSyllabus: (course: SapCourse) => void;
}

export function Footer({ onSelectCourseSyllabus }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hi Chanu Sir, I visited chanusk.in and would like SAP training details.'
  );

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              {!logoError ? (
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Chanu SK Info Tech Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <span className="h-10 w-10 rounded-lg bg-[#0070F3] text-white font-bold flex items-center justify-center">
                  CS
                </span>
              )}
              <div>
                <p className="text-lg font-bold text-white leading-tight">
                  {CONTACT.name}
                </p>
                <p className="text-xs text-[#F59E0B]">
                  {CONTACT.title}
                </p>
              </div>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Practical, project-driven SAP S/4HANA &amp; End-User training in Telugu &amp;
              English backed by 14+ years of enterprise implementation expertise.
            </p>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">WhatsApp: {CONTACT.whatsappDisplay}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Chanu SK
                </a>
              </li>
              <li>
                <a href="#trainings" className="hover:text-white transition-colors">
                  SAP Trainings
                </a>
              </li>
              <li>
                <a href="#youtube-hub" className="hover:text-white transition-colors">
                  YouTube Hub
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Training Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Course Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* All 5 SAP Course Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">SAP Training Tracks</h3>
            <ul className="space-y-2.5 text-sm">
              {SAP_COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourseSyllabus(course)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* YouTube Channels & Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">YouTube Channels</h3>
            <ul className="space-y-3 text-sm">
              {YOUTUBE_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-2 hover:text-white transition-colors"
                  >
                    <Youtube className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>
                      <span className="font-semibold text-white group-hover:text-[#F59E0B] transition-colors">
                        {channel.name}
                      </span>
                      <span className="block text-xs text-slate-400">
                        {channel.language} · {channel.subscribers} Subscribers
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={INTERVIEW_WORKSHOP_PLAYLIST.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors"
                >
                  <span>S/4HANA Interview Workshop Playlist</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Designer Credit */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {CONTACT.website} · Chanu SK Info Tech. All rights
            reserved.
          </p>
          <p className="tabular-nums">
            Designed by{' '}
            <span className="text-slate-200 font-medium">{CONTACT.designerCredit}</span> ·{' '}
            <a
              href={`tel:${CONTACT.designerPhone}`}
              className="hover:text-white transition-colors"
            >
              {CONTACT.designerPhone}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
