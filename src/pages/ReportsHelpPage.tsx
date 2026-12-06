import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { KineticLabel } from '../components/KineticLabel';

interface ReportField {
  id: string;
  label: string;
  placeholderSample: string;
  purpose: string;
  guidance: string;
}

const REPORT_FIELDS: ReportField[] = [
  {
    id: 'test-name',
    label: 'Test Name',
    placeholderSample: '[Analyte / Panel Name]',
    purpose:
      'Identifies the specific diagnostic assay or panel performed by the laboratory.',
    guidance:
      'Verify that the test name and analytical method match the investigation requested by your clinician.',
  },
  {
    id: 'result-field',
    label: 'Result Field',
    placeholderSample: '[Measured Output]',
    purpose:
      'Displays the quantitative measurement or qualitative observation recorded by the analyzer or technologist.',
    guidance:
      'An individual number should never be read in isolation; clinicians evaluate patterns over time alongside symptoms and medical history.',
  },
  {
    id: 'unit',
    label: 'Unit',
    placeholderSample: '[e.g., mg/dL · mmol/L · U/L]',
    purpose:
      'Specifies the measurement scale used for the numerical value.',
    guidance:
      'Different countries or laboratories may report the same analyte in conventional units (such as mg/dL) or SI units (such as mmol/L).',
  },
  {
    id: 'reference-interval',
    label: 'Reference Interval Field',
    placeholderSample: '[Laboratory-Specific Range]',
    purpose:
      'Shows the statistical range typically observed across a reference population using that specific instrument and reagent.',
    guidance:
      'Reference intervals vary across laboratories due to differences in equipment, calibration, age groups, and clinical methodology.',
  },
  {
    id: 'lab-comments',
    label: 'Laboratory Comments',
    placeholderSample: '[Analytical / Method Note]',
    purpose:
      'Provides technical context such as assay methodology, specimen condition notes, or dilution remarks.',
    guidance:
      'Helpful for clinicians comparing serial results obtained on different analytical platforms.',
  },
  {
    id: 'review-info',
    label: 'Review Information',
    placeholderSample: '[Authorized Reviewer & Timestamp]',
    purpose:
      'Documents technical verification and professional authorization by qualified laboratory personnel.',
    guidance:
      'Confirms the report has completed internal quality review prior to release via authorized channels.',
  },
];

const REPORT_FAQS = [
  {
    q: 'Can I view or download my actual medical report on LabConnect?',
    a: 'No. LabConnect does not host patient records or report portals. Actual laboratory reports must always be retrieved directly through the issuing laboratory’s authorized, authenticated delivery channels.',
  },
  {
    q: 'Why does one laboratory’s reference interval look slightly different from another’s?',
    a: 'Laboratories establish or verify reference intervals based on their specific analyzer models, reagent chemistry, calibration standards, and local reference populations.',
  },
  {
    q: 'What should I do if a report from a laboratory is unavailable or delayed?',
    a: 'Contact the issuing laboratory directly using your authorized requisition receipt, verify the contact details provided at collection, and check with your clinician’s office if the report was routed to them directly.',
  },
];

export function ReportsHelpPage() {
  const [selectedFieldId, setSelectedFieldId] = useState<string>(REPORT_FIELDS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Reports Help — LabConnect Diagnostics';
  }, []);

  const activeField =
    REPORT_FIELDS.find((f) => f.id === selectedFieldId) || REPORT_FIELDS[0];

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
            <KineticLabel text="RPT-GUIDE" />
            <span aria-hidden="true">·</span>
            <span>Educational Report Assistance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Reports Help &amp; Anatomy
          </h1>
          <p className="text-sm sm:text-base text-[#E8EDF2]/80 max-w-2xl leading-relaxed">
            Learn how diagnostic reports are organized, understand units and reference intervals, and review privacy-conscious guidance for accessing authorized reports from a provider.
          </p>
        </div>
      </section>

      {/* Interactive Educational Report Anatomy */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="max-w-2xl mb-8">
            <p className="font-mono-tech text-xs text-[#596473] mb-1">
              Interactive Educational Diagram
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151923] mb-2">
              Anatomy of a Diagnostic Report
            </h2>
            <p className="text-sm text-[#596473] leading-relaxed">
              Select any structural section in the abstract report schematic below to understand its general role. No patient names, numerical results, or medical diagnoses are displayed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Abstract Schematic Document */}
            <div className="lg:col-span-7 border border-[#DCE2E9] bg-[#F7F9FC] p-5 sm:p-6">
              <div className="border border-[#151923]/20 bg-[#FFFFFF] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCE2E9]">
                  <div>
                    <span className="font-mono-tech text-[11px] text-[#596473] block">
                      Abstract Educational Structure
                    </span>
                    <span className="font-display text-base font-bold text-[#151923]">
                      Laboratory Report Layout Schematic
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs text-[#596473]">
                    Non-Clinical Illustration
                  </span>
                </div>

                {/* Column Header Mock */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {REPORT_FIELDS.slice(0, 4).map((field) => {
                    const active = field.id === selectedFieldId;
                    return (
                      <button
                        key={field.id}
                        type="button"
                        onClick={() => setSelectedFieldId(field.id)}
                        aria-pressed={active}
                        className={`p-3.5 text-left border transition-colors ${
                          active
                            ? 'bg-[#111318] text-[#FFFFFF] border-[#00D4FF]'
                            : 'bg-[#F7F9FC] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                        }`}
                      >
                        <span
                          className={`block font-mono-tech text-[11px] mb-1 ${
                            active ? 'text-[#00D4FF]' : 'text-[#596473]'
                          }`}
                        >
                          {field.label}
                        </span>
                        <span className="block text-xs font-medium">
                          {field.placeholderSample}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Comments & Review Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {REPORT_FIELDS.slice(4).map((field) => {
                    const active = field.id === selectedFieldId;
                    return (
                      <button
                        key={field.id}
                        type="button"
                        onClick={() => setSelectedFieldId(field.id)}
                        aria-pressed={active}
                        className={`p-4 text-left border transition-colors ${
                          active
                            ? 'bg-[#111318] text-[#FFFFFF] border-[#00D4FF]'
                            : 'bg-[#F7F9FC] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                        }`}
                      >
                        <span
                          className={`block font-mono-tech text-[11px] mb-1 ${
                            active ? 'text-[#00D4FF]' : 'text-[#596473]'
                          }`}
                        >
                          {field.label}
                        </span>
                        <span className="block text-xs font-medium">
                          {field.placeholderSample}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Selected Field Explanation */}
            <div className="lg:col-span-5 border border-[#DCE2E9] bg-[#111318] text-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div>
                <span className="font-mono-tech text-xs text-[#00D4FF] block mb-2">
                  Selected Report Component
                </span>
                <h3 className="font-display text-2xl font-bold mb-3">
                  {activeField.label}
                </h3>
                <p className="text-sm sm:text-base text-[#E8EDF2] leading-relaxed mb-4">
                  {activeField.purpose}
                </p>
                <div className="border-t border-[#343B45] pt-4">
                  <span className="font-mono-tech text-[11px] text-[#00D4FF] block mb-1">
                    Reading Guidance
                  </span>
                  <p className="text-sm text-[#E8EDF2]/80 leading-relaxed">
                    {activeField.guidance}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                {REPORT_FIELDS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFieldId(f.id)}
                    className={`px-2.5 py-1 text-xs border ${
                      f.id === selectedFieldId
                        ? 'bg-[#00D4FF] text-[#111318] border-[#00D4FF] font-semibold'
                        : 'bg-[#1C2028] text-[#E8EDF2] border-[#343B45] hover:border-[#00D4FF]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Report Guidance Sections */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#151923]">
              Understanding Units of Measurement
            </h2>
            <p className="text-sm text-[#596473] leading-relaxed">
              Laboratory measurements use standardized concentration or activity units such as milligrams per deciliter (mg/dL), millimoles per liter (mmol/L), units per liter (U/L), or percentages (%). Never compare numbers from two reports without verifying that both use identical units.
            </p>
          </article>

          <article className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#151923]">
              Why Reference Intervals Differ
            </h2>
            <p className="text-sm text-[#596473] leading-relaxed">
              Reference intervals are calibrated to specific analyzers, reagent kits, and demographic distributions. A result sitting near or outside an interval requires evaluation by your clinician, who considers clinical history rather than a single isolated boundary.
            </p>
          </article>

          <article className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473]">
              <FileText className="w-4 h-4 text-[#151923]" aria-hidden="true" />
              <span>Authorized Access</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#151923]">
              Accessing Reports from a Provider
            </h2>
            <p className="text-sm text-[#596473] leading-relaxed">
              Actual diagnostic reports contain sensitive personal health information and must be retrieved only through the issuing laboratory’s official, authenticated channels (such as verified patient portals, encrypted delivery, or physical collection with valid identification).
            </p>
          </article>

          <article className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473]">
              <ShieldCheck className="w-4 h-4 text-[#237A57]" aria-hidden="true" />
              <span>Privacy &amp; Unavailable Reports</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#151923]">
              Privacy &amp; Report Unavailability Guidance
            </h2>
            <p className="text-sm text-[#596473] leading-relaxed">
              If an expected report is unavailable, contact your issuing provider directly. Do not share medical record numbers, diagnostic values, or confidential health documents through public web forms or unencrypted messaging.
            </p>
          </article>
        </div>

        {/* FAQs + Contact Shortcut */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#151923] mb-4">
              Report Assistance FAQs
            </h2>
            <div className="divide-y divide-[#DCE2E9] border-t border-b border-[#DCE2E9]">
              {REPORT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#151923]">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-[#596473] leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 border border-[#DCE2E9] bg-[#1C2028] text-[#FFFFFF] p-6 sm:p-8 space-y-4">
            <p className="font-mono-tech text-xs text-[#00D4FF]">
              General Support
            </p>
            <h2 className="font-display text-2xl font-bold">
              Have a general question about reports?
            </h2>
            <p className="text-sm text-[#E8EDF2]/80 leading-relaxed">
              Use our local enquiry page for general non-clinical report questions. Please avoid entering personal health records or diagnostic numbers.
            </p>
            <Link
              to="/contact?category=Report+Assistance"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
            >
              <span>Go to Contact Support</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
