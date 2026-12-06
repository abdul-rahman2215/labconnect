import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { LocationDirectory } from '../components/LocationDirectory';
import { KineticLabel } from '../components/KineticLabel';

const ENQUIRY_CATEGORIES = [
  'Test Information',
  'Preparation Guidance',
  'Home Collection',
  'Report Assistance',
  'Collection Center Information',
  'General Enquiry',
];

const MAX_MESSAGE_LENGTH = 600;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    initialCat && ENQUIRY_CATEGORIES.includes(initialCat)
      ? initialCat
      : ENQUIRY_CATEGORIES[0]
  );
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact — LabConnect Diagnostics';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      errs.message = 'Please enter a brief general enquiry (at least 10 characters).';
    }
    if (!privacyAccepted) {
      errs.privacyAccepted = 'Please acknowledge the privacy and local-only notice.';
    }

    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setCategory(ENQUIRY_CATEGORIES[0]);
    setMessage('');
    setPrivacyAccepted(false);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
            <KineticLabel text="CONTACT" />
            <span aria-hidden="true">·</span>
            <span>General Enquiries &amp; Support</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Contact LabConnect
          </h1>
          <p className="text-sm sm:text-base text-[#E8EDF2]/80 max-w-2xl leading-relaxed">
            Review illustrative contact details, explore fictional sample collection centers, or compose a general non-clinical enquiry locally in your browser.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Organization Support Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#151923]">
                Illustrative Support Desk
              </h2>
              <p className="text-sm text-[#596473] leading-relaxed">
                Contact details below are fictional placeholder channels presented for editorial completeness.
              </p>

              <div className="space-y-4 pt-2 border-t border-[#DCE2E9] text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#111318] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">
                      General Enquiries (Example Domain)
                    </span>
                    <span className="font-mono-tech font-medium text-[#151923]">
                      support@labconnect.example
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#111318] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">
                      Support Telephone (Fictional)
                    </span>
                    <span className="font-mono-tech font-medium text-[#151923]">
                      +91 80 0000 0190
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#111318] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">
                      Illustrative Operating Hours
                    </span>
                    <span className="text-[#151923]">
                      Monday – Saturday, 07:00 – 19:00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Helpful Shortcuts */}
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#151923]">
                Quick Guidance Shortcuts
              </h3>
              <div className="flex flex-col gap-2">
                <Link
                  to="/home-collection"
                  className="flex items-center justify-between px-4 py-3 border border-[#DCE2E9] bg-[#F7F9FC] text-xs font-semibold text-[#151923] hover:border-[#111318]"
                >
                  <span>Home Collection Request Form</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/reports-help"
                  className="flex items-center justify-between px-4 py-3 border border-[#DCE2E9] bg-[#F7F9FC] text-xs font-semibold text-[#151923] hover:border-[#111318]"
                >
                  <span>Reports Help &amp; Anatomy</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/preparation-guide"
                  className="flex items-center justify-between px-4 py-3 border border-[#DCE2E9] bg-[#F7F9FC] text-xs font-semibold text-[#151923] hover:border-[#111318]"
                >
                  <span>Test Preparation Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#237A57] bg-[#FFFFFF] p-8 space-y-5"
              >
                <div className="flex items-center gap-3 text-[#237A57]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-semibold">
                    Local Enquiry Prepared
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#151923]">
                  Your general enquiry summary has been prepared locally. No message has been transmitted externally.
                </h2>
                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-4 text-sm space-y-1.5">
                  <p>
                    <strong>Category:</strong> {category}
                  </p>
                  <p>
                    <strong>Name:</strong> {fullName} ({email})
                  </p>
                  <p>
                    <strong>Enquiry Note:</strong> {message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111318] text-[#FFFFFF] text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Enquiry Form</span>
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
              >
                <div className="border-b border-[#DCE2E9] pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#151923]">
                    General Enquiry Form
                  </h2>
                </div>

                {/* Medical Privacy Warning */}
                <div className="border border-[#FF6B35] bg-[#FF6B35]/10 p-4 flex items-start gap-3 text-xs text-[#151923]">
                  <ShieldAlert className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Privacy Reminder:</strong> Do not enter medical records, diagnostic results, prescriptions, or sensitive personal health information into the enquiry field.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Full Name <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Email Address <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-category" className="block text-xs font-semibold text-[#151923] mb-1.5">
                    Enquiry Category <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="ct-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                  >
                    {ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="ct-message" className="text-xs font-semibold text-[#151923]">
                      Message <span className="text-[#B42318]">*</span>
                    </label>
                    <span className="font-mono-tech text-[11px] text-[#596473]">
                      {message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="ct-message"
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask a general non-clinical question about tests, preparation, or collection logistics..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 accent-[#111318]"
                    />
                    <span className="text-xs text-[#151923] leading-relaxed">
                      I understand this enquiry form validates locally in the browser and does not transmit data externally or store personal records.
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <p role="alert" className="mt-2 text-xs text-[#B42318]">{errors.privacyAccepted}</p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 border border-[#DCE2E9] text-xs font-medium text-[#596473]"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
                  >
                    Prepare Enquiry Summary
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Sample Collection Locations Directory */}
        <div className="mt-16 pt-12 border-t border-[#DCE2E9]">
          <h2 className="font-display text-2xl font-bold text-[#151923] mb-2">
            Illustrative Sample Collection Centers
          </h2>
          <p className="text-sm text-[#596473] mb-6">
            Explore fictional center localities and schematic coordinates.
          </p>
          <LocationDirectory />
        </div>
      </section>
    </div>
  );
}
