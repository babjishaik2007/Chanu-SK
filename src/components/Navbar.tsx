import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_ASSETS, CONTACT, buildWhatsAppUrl } from '../data/academyData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'SAP Trainings', href: '#trainings' },
  { label: 'YouTube Hub', href: '#youtube-hub' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hi Chanu Sir, I visited chanusk.in and would like details about SAP training.'
  );

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0B192C]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F3] rounded-md"
        >
          {!logoError ? (
            <img
              src={BRAND_ASSETS.logo}
              alt="Chanu SK Info Tech Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-10 sm:h-11 w-auto object-contain shrink-0"
            />
          ) : (
            <span className="h-10 w-10 rounded-lg bg-[#0070F3] text-white font-bold flex items-center justify-center text-sm shrink-0">
              CS
            </span>
          )}
          <span className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            {CONTACT.name}
          </span>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F59E0B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0058C4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Enquire Now
          </a>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B192C] border-b border-white/10 px-4 pt-3 pb-5 shadow-xl">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0058C4] rounded-lg transition-colors"
            >
              Enquire Now
            </a>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
