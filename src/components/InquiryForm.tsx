import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, SAP_COURSES, buildWhatsAppUrl } from '../data/academyData';

interface InquiryFormProps {
  preselectedCourse: string;
}

type MediumOption = 'Telugu' | 'English';
type ProfileOption = 'Student' | 'Working Professional' | 'Career Switch';

const MEDIUM_OPTIONS: MediumOption[] = ['Telugu', 'English'];
const PROFILE_OPTIONS: ProfileOption[] = [
  'Student',
  'Working Professional',
  'Career Switch',
];

export function InquiryForm({ preselectedCourse }: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [course, setCourse] = useState(SAP_COURSES[0].title);
  const [medium, setMedium] = useState<MediumOption>('Telugu');
  const [profile, setProfile] = useState<ProfileOption>('Working Professional');
  const [errors, setErrors] = useState<{ fullName?: string; whatsappNumber?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCourse) {
      setCourse(preselectedCourse);
    }
  }, [preselectedCourse]);

  const validate = () => {
    const nextErrors: { fullName?: string; whatsappNumber?: string } = {};
    const trimmedName = fullName.trim();
    const digitsOnly = whatsappNumber.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.whatsappNumber = 'Please enter a valid 10-digit WhatsApp number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      'Hi Chanu Sir, I submitted a training inquiry on www.chanusk.in:',
      '',
      `Name: ${fullName.trim()}`,
      `WhatsApp Number: ${whatsappNumber.trim()}`,
      `Course Interested In: ${course}`,
      `Preferred Medium: ${medium}`,
      `Current Profile: ${profile}`,
      '',
      'Please share upcoming batch details, demo class access, and syllabus.',
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setFormattedMessage(message);
    setSubmittedUrl(waUrl);

    // Open WhatsApp cleanly via an anchor element without calling window.open
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Direct WhatsApp Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0070F3]">
              Instant WhatsApp Demo &amp; Course Inquiry
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C] leading-tight">
              Get Upcoming Batch Timings, Free Demo Access &amp; Syllabus
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Fill out your details to send a structured inquiry directly to Chanu SK&apos;s
              official WhatsApp desk. Receive the module syllabus PDF, Telugu/English batch
              schedules, and career guidance.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 space-y-5">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Official WhatsApp Desk
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Hi Chanu Sir, I visited chanusk.in and want details about SAP training.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-xl font-bold text-[#0B192C] hover:text-[#16A34A] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#16A34A]" />
                  <span>{CONTACT.whatsappDisplay}</span>
                </a>
              </div>

              <div className="space-y-2.5 text-sm text-slate-600">
                <p className="font-semibold text-[#0B192C]">What you receive immediately:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>Detailed real-time curriculum PDF for your chosen SAP track</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>Next live batch schedule in Telugu or English medium</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                    <span>1-on-1 guidance on selecting Functional vs. End-User track</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-semibold text-[#0B192C] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g. Rajesh Kumar"
                      required
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B192C] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 transition-colors ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0070F3]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-semibold text-[#0B192C] mb-1.5"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => {
                        setWhatsappNumber(e.target.value);
                        if (errors.whatsappNumber)
                          setErrors((p) => ({ ...p, whatsappNumber: undefined }));
                      }}
                      placeholder="+91 98765 43210"
                      required
                      aria-invalid={Boolean(errors.whatsappNumber)}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B192C] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 transition-colors tabular-nums ${
                        errors.whatsappNumber
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0070F3]'
                      }`}
                    />
                    {errors.whatsappNumber && (
                      <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Course Dropdown */}
                <div>
                  <label
                    htmlFor="inquiry-course"
                    className="block text-sm font-semibold text-[#0B192C] mb-1.5"
                  >
                    Course Interested In
                  </label>
                  <select
                    id="inquiry-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B192C] focus:border-[#0070F3] focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 transition-colors"
                  >
                    {SAP_COURSES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Medium & Current Profile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="block text-sm font-semibold text-[#0B192C] mb-1.5">
                      Preferred Medium
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred Medium"
                      className="grid grid-cols-2 gap-2 p-1 bg-[#F1F5F9] rounded-xl"
                    >
                      {MEDIUM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={medium === option}
                          onClick={() => setMedium(option)}
                          className={`py-2.5 px-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                            medium === option
                              ? 'bg-white text-[#0B192C] shadow-xs'
                              : 'text-slate-600 hover:text-[#0B192C]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-profile"
                      className="block text-sm font-semibold text-[#0B192C] mb-1.5"
                    >
                      Current Profile
                    </label>
                    <select
                      id="inquiry-profile"
                      value={profile}
                      onChange={(e) => setProfile(e.target.value as ProfileOption)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B192C] focus:border-[#0070F3] focus:outline-none focus:ring-2 focus:ring-[#0070F3]/25 transition-colors"
                    >
                      {PROFILE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Send Course Inquiry on WhatsApp</span>
                  </button>
                  <p className="mt-2.5 text-center text-xs text-slate-500">
                    Opens WhatsApp chat with {CONTACT.whatsappDisplay} pre-filled with your details.
                  </p>
                </div>
              </form>

              {/* Validated Confirmation & Direct Fallback Launch */}
              {submittedUrl && (
                <div
                  role="status"
                  className="mt-6 pt-6 border-t border-slate-200 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Inquiry message prepared for WhatsApp</span>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-700 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 leading-relaxed">
                    {formattedMessage}
                  </pre>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B192C] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#16A34A]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-500" />
                          <span>Copy Inquiry Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
