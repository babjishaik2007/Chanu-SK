import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryItem,
  SAP_COURSES,
  SapCourse,
  VideoItem,
  buildWhatsAppUrl,
} from './data/academyData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndGallery } from './components/AboutAndGallery';
import { CoursesSection } from './components/CoursesSection';
import { YouTubeHub } from './components/YouTubeHub';
import { InquiryForm } from './components/InquiryForm';
import { Footer } from './components/Footer';
import { SyllabusModal } from './components/SyllabusModal';
import { VideoModal } from './components/VideoModal';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<SapCourse | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [preselectedInquiryCourse, setPreselectedInquiryCourse] = useState<string>(
    SAP_COURSES[0].title
  );

  const handleOpenLightbox = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handleEnquireCourse = (courseTitle: string) => {
    setPreselectedInquiryCourse(courseTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Hi Chanu Sir, I visited chanusk.in and want details about SAP training.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B192C]">
      <Navbar />

      <main className="flex-1">
        <Hero onWatchVideo={setActiveVideo} />
        <AboutAndGallery
          onOpenLightbox={handleOpenLightbox}
          onWatchVideo={setActiveVideo}
        />
        <CoursesSection
          onSelectCourseSyllabus={setSelectedCourse}
          onWatchVideo={setActiveVideo}
        />
        <YouTubeHub onWatchVideo={setActiveVideo} />
        <InquiryForm preselectedCourse={preselectedInquiryCourse} />
      </main>

      <Footer onSelectCourseSyllabus={setSelectedCourse} />

      {/* Persistent Floating Bottom-Right WhatsApp Action */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chanu SK on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
      </a>

      {/* Interactive Modals */}
      <SyllabusModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onWatchVideo={setActiveVideo}
        onEnquireCourse={handleEnquireCourse}
      />

      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
