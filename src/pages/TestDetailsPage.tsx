import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  GitCompare,
  Home as HomeIcon,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';
import {
  getCatalogueItemById,
  getTestById,
  formatInr,
} from '../data/diagnostics';
import { LAB_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';
import { useLabContext } from '../context/LabContext';
import { KineticLabel } from '../components/KineticLabel';

export function TestDetailsPage() {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const {
    addToComparison,
    removeFromComparison,
    isInComparison,
    addPreselectedBookingId,
    setPreselectedHomeCollectionId,
  } = useLabContext();

  const item = getCatalogueItemById(testId);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [compareNotice, setCompareNotice] = useState('');

  useEffect(() => {
    if (item) {
      document.title = `${item.name} — LabConnect Diagnostics`;
    } else {
      document.title = 'Test Not Found — LabConnect Diagnostics';
    }
  }, [item]);

  if (!item) {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#B42318]">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
            <span>Invalid Catalogue Identifier</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-[#151923]">
            Diagnostic entry not found
          </h1>
          <p className="text-sm sm:text-base text-[#596473] leading-relaxed">
            The requested test or package identifier (<span className="font-mono-tech">{testId || 'none'}</span>) does not correspond to an entry in the LabConnect catalogue.
          </p>
          <div className="pt-2">
            <Link
              to="/tests-packages"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#111318] text-[#FFFFFF] text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Tests &amp; Packages</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const compared = isInComparison(item.id);
  const handleCompare = () => {
    if (compared) {
      removeFromComparison(item.id);
      setCompareNotice('');
      return;
    }
    const res = addToComparison(item.id);
    if (!res.added && res.reason) {
      setCompareNotice(res.reason);
      window.setTimeout(() => setCompareNotice(''), 3500);
    }
  };

  const relatedItems = item.relatedTestIds
    .map((id) => getCatalogueItemById(id))
    .filter((rel): rel is NonNullable<typeof rel> => Boolean(rel));

  const specimenInfo =
    item.kind === 'test' ? item.specimenType : item.specimenSummary;

  return (
    <div>
      {/* Dark Technical Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <Link
            to="/tests-packages"
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#00D4FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#E8EDF2]/80 mb-3">
                <KineticLabel text={item.code} />
                {item.kind === 'test' && item.abbreviation && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{item.abbreviation}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span>{item.kind === 'package' ? 'Screening Package' : 'Individual Test'}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                {item.name}
              </h1>
              <p className="text-base text-[#E8EDF2]/85 leading-relaxed max-w-2xl">
                {item.generalPurpose}
              </p>
            </div>

            <div className="lg:col-span-4 border border-[#343B45] bg-[#1C2028] p-5">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs text-[#E8EDF2]/75">Illustrative Price</span>
                <span className="font-mono-tech text-2xl font-bold text-[#FFFFFF]">
                  {formatInr(item.illustrativePriceInr)}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addPreselectedBookingId(item.id);
                    navigate(`/book-a-test?item=${encodeURIComponent(item.id)}`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
                >
                  <span>Book a Test</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPreselectedHomeCollectionId(item.id);
                      navigate(`/home-collection?item=${encodeURIComponent(item.id)}`);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#343B45] bg-[#111318] text-xs font-medium text-[#FFFFFF] hover:border-[#00D4FF]"
                  >
                    <HomeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Home Collection</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCompare}
                    aria-pressed={compared}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border text-xs font-medium ${
                      compared
                        ? 'border-[#00D4FF] bg-[#00D4FF] text-[#111318]'
                        : 'border-[#343B45] bg-[#111318] text-[#FFFFFF] hover:border-[#00D4FF]'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{compared ? 'In Comparison' : 'Compare'}</span>
                  </button>
                </div>
              </div>

              {compareNotice && (
                <p role="status" className="mt-2 text-xs text-[#FF6B35]">
                  {compareNotice}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Content */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Analytical & Preparation Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Technical Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#DCE2E9] bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE2E9]">
              <div className="p-5">
                <p className="font-mono-tech text-xs text-[#596473] mb-1">
                  Specimen Information
                </p>
                <p className="text-sm font-semibold text-[#151923]">
                  {specimenInfo}
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono-tech text-xs text-[#596473] mb-1">
                  Fasting Consideration
                </p>
                <p className="text-sm font-semibold text-[#151923]">
                  {item.fastingStatus}
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono-tech text-xs text-[#596473] mb-1">
                  Collection Options
                </p>
                <p className="text-sm font-semibold text-[#151923]">
                  {item.collectionPreferences.join(' · ')}
                </p>
              </div>
            </div>

            {/* What It Measures OR Included Package Tests */}
            {item.kind === 'test' ? (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#151923] mb-3">
                  What this test generally measures
                </h2>
                <p className="text-base text-[#151923] leading-relaxed">
                  {item.whatItMeasures}
                </p>
                <p className="mt-4 text-xs text-[#596473] leading-relaxed">
                  Note: Specific analytical methods and reference intervals depend on laboratory instrumentation and clinical context. Laboratory results should always be interpreted by a qualified clinician.
                </p>
              </div>
            ) : (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="flex items-baseline justify-between mb-4">
                  <h2 className="font-display text-2xl font-bold text-[#151923]">
                    Included Tests ({item.includedTestIds.length})
                  </h2>
                  <span className="font-mono-tech text-xs text-[#596473]">
                    Mapped to Catalogue Entries
                  </span>
                </div>
                <div className="divide-y divide-[#DCE2E9] border-t border-b border-[#DCE2E9]">
                  {item.includedTestIds.map((tid) => {
                    const sub = getTestById(tid);
                    if (!sub) return null;
                    return (
                      <div
                        key={sub.id}
                        className="py-3.5 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div>
                          <Link
                            to={`/tests/${sub.id}`}
                            className="text-sm font-semibold text-[#151923] hover:text-[#007A99]"
                          >
                            {sub.name}
                            {sub.abbreviation ? ` (${sub.abbreviation})` : ''}
                          </Link>
                          <p className="text-xs text-[#596473] mt-0.5">
                            {sub.category} · {sub.specimenType}
                          </p>
                        </div>
                        <Link
                          to={`/tests/${sub.id}`}
                          className="text-xs font-mono-tech text-[#151923] hover:underline"
                        >
                          View Test →
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Preparation Guidance */}
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#151923]">
                  Preparation Instructions
                </h2>
                <Link
                  to="/preparation-guide"
                  className="text-xs font-semibold text-[#007A99] hover:underline"
                >
                  Open Full Preparation Guide →
                </Link>
              </div>
              <p className="text-sm sm:text-base text-[#151923] leading-relaxed">
                {item.preparationGuidance}
              </p>

              <ul className="space-y-2.5 pt-2">
                {item.preparationChecklist.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-[#151923] bg-[#F7F9FC] border border-[#DCE2E9] p-3.5"
                  >
                    <span className="font-mono-tech text-xs text-[#596473] mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#596473] leading-relaxed pt-2">
                Requirements can vary based on laboratory protocol and individual medical circumstances. Please confirm exact instructions with the issuing laboratory or your prescribing clinician, and never discontinue prescribed medication without medical direction.
              </p>
            </div>

            {/* Expandable FAQs */}
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#151923] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-[#DCE2E9] border-t border-b border-[#DCE2E9]">
                {item.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#151923]">
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm text-[#596473] leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Lab Image & Related Entries */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#DCE2E9] bg-[#FFFFFF]">
              <SafeImage
                src={
                  item.kind === 'package'
                    ? LAB_IMAGES.clinicalLab.src
                    : LAB_IMAGES.microscope.src
                }
                alt={
                  item.kind === 'package'
                    ? LAB_IMAGES.clinicalLab.alt
                    : LAB_IMAGES.microscope.alt
                }
                aspectClassName="aspect-[4/3]"
              />
              <div className="p-5">
                <p className="font-mono-tech text-xs text-[#596473] mb-1">
                  Educational Context
                </p>
                <p className="text-xs text-[#596473] leading-relaxed">
                  LabConnect provides structured diagnostic catalogue information. No turnaround time guarantees or individualized reference thresholds are generated on this page.
                </p>
              </div>
            </div>

            {relatedItems.length > 0 && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6">
                <h2 className="font-display text-lg font-bold text-[#151923] mb-4">
                  Related Catalogue Entries
                </h2>
                <div className="divide-y divide-[#DCE2E9]">
                  {relatedItems.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/tests/${rel.id}`}
                      className="block py-3 group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#151923] group-hover:text-[#007A99]">
                          {rel.name}
                        </span>
                        <span className="font-mono-tech text-xs text-[#596473]">
                          {formatInr(rel.illustrativePriceInr)}
                        </span>
                      </div>
                      <span className="block text-xs text-[#596473] mt-0.5">
                        {rel.category}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
