import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  ShieldCheck,
  FileText,
  Home as HomeIcon,
  ClipboardCheck,
  GitCompare,
} from 'lucide-react';
import {
  ALL_CATALOGUE_ITEMS,
  DIAGNOSTIC_CATEGORIES,
  DIAGNOSTIC_TESTS,
  HEALTH_PACKAGES,
  formatInr,
  getTestById,
} from '../data/diagnostics';
import { LAB_IMAGES } from '../data/images';
import { DigitalMicroscope } from '../components/DigitalMicroscope';
import { DiagnosticSignalNetwork } from '../components/DiagnosticSignalNetwork';
import { WorkflowExplorer } from '../components/WorkflowExplorer';
import { LocationDirectory } from '../components/LocationDirectory';
import { SafeImage } from '../components/SafeImage';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { KineticLabel } from '../components/KineticLabel';
import { useLabContext } from '../context/LabContext';

const POPULAR_SHORTCUT_IDS = ['cbc', 'hba1c', 'lipid-profile', 'thyroid-profile', 'lft', 'kft', 'vitamin-d'];

export function HomePage() {
  const navigate = useNavigate();
  const { addToComparison, isInComparison, addPreselectedBookingId } = useLabContext();
  const [heroSearch, setHeroSearch] = useState('');
  const [compareFeedback, setCompareFeedback] = useState<string>('');

  useEffect(() => {
    document.title = 'LabConnect — Medical Laboratory & Diagnostics';
  }, []);

  const trimmed = heroSearch.trim().toLowerCase();
  const suggestions = trimmed
    ? ALL_CATALOGUE_ITEMS.filter((item) => {
        const matchName = item.name.toLowerCase().includes(trimmed);
        const matchAbbr =
          item.kind === 'test' && item.abbreviation
            ? item.abbreviation.toLowerCase().includes(trimmed)
            : false;
        const matchCat = item.category.toLowerCase().includes(trimmed);
        const matchKw = item.keywords.some((k) => k.toLowerCase().includes(trimmed));
        return matchName || matchAbbr || matchCat || matchKw;
      }).slice(0, 6)
    : [];

  const handleCompareToggle = (id: string) => {
    const res = addToComparison(id);
    if (!res.added && res.reason) {
      setCompareFeedback(res.reason);
      window.setTimeout(() => setCompareFeedback(''), 3500);
    }
  };

  return (
    <div>
      {/* SECTION 1 — Interactive Scientific Hero (Dark Carbon Surface) */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45] bg-precision-grid-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Editorial Headline & CTA */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono-tech text-[#00D4FF] mb-5">
                  <KineticLabel text="SEC-01" />
                  <span aria-hidden="true">·</span>
                  <span>The Science of Clarity</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold tracking-tight leading-[1.06] text-[#FFFFFF] mb-6">
                  Better understanding begins with clarity.
                </h1>

                <p className="text-base sm:text-lg text-[#E8EDF2]/85 leading-relaxed max-w-xl mb-8">
                  Precision in every detail. Explore clear diagnostic test information, preparation requirements, and structured home collection request planning built around transparency and patient confidence.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/tests-packages"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Tests</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/home-collection"
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#343B45] bg-[#1C2028] text-[#FFFFFF] text-sm font-medium hover:border-[#00D4FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Home Collection</span>
                  </Link>
                </div>
              </div>

              {/* Clean Structural Key Points (no floating cards) */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#343B45]">
                <div>
                  <span className="block font-mono-tech text-lg font-semibold text-[#FFFFFF]">
                    {DIAGNOSTIC_TESTS.length}
                  </span>
                  <span className="text-xs text-[#E8EDF2]/70">
                    Individual Tests
                  </span>
                </div>
                <div>
                  <span className="block font-mono-tech text-lg font-semibold text-[#FFFFFF]">
                    {HEALTH_PACKAGES.length}
                  </span>
                  <span className="text-xs text-[#E8EDF2]/70">
                    Illustrative Panels
                  </span>
                </div>
                <div>
                  <span className="block font-mono-tech text-lg font-semibold text-[#00D4FF]">
                    Local
                  </span>
                  <span className="text-xs text-[#E8EDF2]/70">
                    Privacy-First Forms
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Digital Microscope */}
            <div className="lg:col-span-7">
              <ErrorBoundary fallbackTitle="Interactive microscope visualization unavailable">
                <DigitalMicroscope />
              </ErrorBoundary>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Find the Right Test Information */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                <KineticLabel text="SEC-02" />
                <span aria-hidden="true">·</span>
                <span>Catalogue Lookup</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#151923] mb-3">
                Find the right test information
              </h2>
              <p className="text-sm sm:text-base text-[#596473] leading-relaxed">
                Search our illustrative catalogue by test name, common abbreviation, diagnostic category, or screening package name.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate(
                    heroSearch.trim()
                      ? `/tests-packages?q=${encodeURIComponent(heroSearch.trim())}`
                      : '/tests-packages'
                  );
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-1">
                  <label htmlFor="home-test-search" className="sr-only">
                    Search diagnostic tests and packages
                  </label>
                  <Search
                    className="w-4 h-4 text-[#596473] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="home-test-search"
                    type="search"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Try Complete Blood Count, HbA1c, TSH, Lipid Profile..."
                    className="w-full pl-10 pr-4 py-3.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] placeholder-[#596473] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#111318] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1C2028] transition-colors whitespace-nowrap shrink-0"
                >
                  Search Catalogue
                </button>
              </form>

              {/* Local Live Suggestions */}
              {trimmed && (
                <div className="mt-2 border border-[#DCE2E9] bg-[#FFFFFF] divide-y divide-[#DCE2E9]">
                  {suggestions.length > 0 ? (
                    suggestions.map((item) => (
                      <Link
                        key={item.id}
                        to={`/tests/${item.id}`}
                        className="px-4 py-3 flex items-center justify-between gap-4 hover:bg-[#F7F9FC] transition-colors"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#151923]">
                            {item.name}
                          </span>
                          <span className="ml-2 font-mono-tech text-xs text-[#596473]">
                            {item.kind === 'test' && item.abbreviation
                              ? item.abbreviation
                              : item.code}
                          </span>
                          <span className="block text-xs text-[#596473]">
                            {item.category}
                          </span>
                        </div>
                        <span className="font-mono-tech text-xs font-semibold text-[#151923]">
                          {formatInr(item.illustrativePriceInr)}
                        </span>
                      </Link>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-xs text-[#596473]">
                      No catalogue entries matched "{heroSearch}". Try searching by category or visit the full catalogue.
                    </div>
                  )}
                </div>
              )}

              {/* Popular Catalogue Shortcuts */}
              <div className="mt-5">
                <p className="font-mono-tech text-[11px] text-[#596473] mb-2.5">
                  Popular Catalogue Shortcuts
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SHORTCUT_IDS.map((id) => {
                    const test = getTestById(id);
                    if (!test) return null;
                    return (
                      <Link
                        key={test.id}
                        to={`/tests/${test.id}`}
                        className="px-3 py-1.5 border border-[#DCE2E9] bg-[#F7F9FC] text-xs font-medium text-[#151923] hover:border-[#111318] transition-colors whitespace-nowrap shrink-0"
                      >
                        {test.name}
                        {test.abbreviation ? ` (${test.abbreviation})` : ''}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Diagnostic Categories */}
      <section className="bg-[#F7F9FC] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                <KineticLabel text="SEC-03" />
                <span aria-hidden="true">·</span>
                <span>Diagnostic Categories</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923]">
                Organized by clinical discipline
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/tests-packages"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#151923] hover:text-[#FF6B35] transition-colors"
              >
                <span>View Complete Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Editorial Laboratory Visual Column */}
            <div className="lg:col-span-4 border border-[#DCE2E9] bg-[#FFFFFF] flex flex-col">
              <SafeImage
                src={LAB_IMAGES.biochemistryBench.src}
                alt={LAB_IMAGES.biochemistryBench.alt}
                aspectClassName="aspect-[4/3]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-xs text-[#596473] mb-2">
                    Analytical Precision
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#151923] mb-2">
                    Structured laboratory taxonomy
                  </h3>
                  <p className="text-sm text-[#596473] leading-relaxed">
                    Every category links directly to filtered entries showing specimen type, general preparation notes, and illustrative INR pricing.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#DCE2E9] text-xs font-mono-tech text-[#596473]">
                  9 Core Categories · Updated Catalogue
                </div>
              </div>
            </div>

            {/* 9-Category Swiss Matrix */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#DCE2E9] bg-[#FFFFFF]">
              {DIAGNOSTIC_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/tests-packages?category=${encodeURIComponent(cat.name)}`}
                  className="group p-5 border-r border-b border-[#DCE2E9] flex flex-col justify-between hover:bg-[#111318] hover:text-[#FFFFFF] transition-colors duration-150"
                >
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473] group-hover:text-[#00D4FF] mb-2">
                      {cat.code}
                    </span>
                    <h3 className="font-display text-lg font-semibold mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#596473] group-hover:text-[#E8EDF2]/80 leading-relaxed">
                      {cat.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DCE2E9] group-hover:border-[#343B45] flex items-center justify-between text-xs font-medium">
                    <span>Filter Category</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Health Packages */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                <KineticLabel text="SEC-04" />
                <span aria-hidden="true">·</span>
                <span>Illustrative Screening Panels</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923]">
                Health Packages
              </h2>
              <p className="text-sm text-[#596473] mt-2 max-w-2xl">
                Illustrative groupings combining related individual tests from our central catalogue. Selection of any screening panel should be guided by your clinician rather than assumed necessary for every individual.
              </p>
            </div>
            <Link
              to="/tests-packages?tab=packages"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#DCE2E9] text-xs font-semibold text-[#151923] hover:border-[#111318]"
            >
              <span>All {HEALTH_PACKAGES.length} Packages</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {compareFeedback && (
            <div
              role="status"
              className="mb-6 border border-[#FF6B35] bg-[#FF6B35]/10 px-4 py-3 text-xs font-medium text-[#151923]"
            >
              {compareFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HEALTH_PACKAGES.map((pkg) => {
              const compared = isInComparison(pkg.id);
              const includedNames = pkg.includedTestIds
                .map((id) => getTestById(id)?.name)
                .filter(Boolean);
              return (
                <article
                  key={pkg.id}
                  className="border border-[#DCE2E9] bg-[#F7F9FC] flex flex-col justify-between"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                      <span>{pkg.code}</span>
                      <span>{pkg.includedTestIds.length} Tests Included</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#151923] mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-[#596473] leading-relaxed mb-4">
                      {pkg.generalPurpose}
                    </p>

                    <div className="border-t border-[#DCE2E9] pt-3 mb-4">
                      <p className="font-mono-tech text-[11px] text-[#596473] mb-1.5">
                        Included Catalogue Tests ({pkg.includedTestIds.length})
                      </p>
                      <p className="text-xs text-[#151923] leading-relaxed">
                        {includedNames.join(' · ')}
                      </p>
                    </div>

                    <div className="text-xs text-[#596473]">
                      <strong className="text-[#151923]">Preparation:</strong>{' '}
                      {pkg.fastingStatus}
                    </div>
                  </div>

                  <div className="border-t border-[#DCE2E9] bg-[#FFFFFF] p-5 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-[#596473]">Illustrative Price</span>
                      <span className="font-mono-tech text-xl font-bold text-[#151923]">
                        {formatInr(pkg.illustrativePriceInr)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/tests/${pkg.id}`}
                        className="px-3 py-2 border border-[#DCE2E9] text-xs font-medium text-[#151923] hover:border-[#111318] whitespace-nowrap"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCompareToggle(pkg.id)}
                        className={`inline-flex items-center gap-1 px-3 py-2 border text-xs font-medium whitespace-nowrap transition-colors ${
                          compared
                            ? 'bg-[#111318] text-[#00D4FF] border-[#111318]'
                            : 'bg-[#FFFFFF] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{compared ? 'In Comparison' : 'Compare'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          addPreselectedBookingId(pkg.id);
                          navigate(`/book-a-test?item=${encodeURIComponent(pkg.id)}`);
                        }}
                        className="ml-auto px-3.5 py-2 bg-[#FF6B35] text-[#111318] text-xs font-semibold hover:bg-[#FF8152] whitespace-nowrap"
                      >
                        Book a Test
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Your Diagnostic Journey (Dark Carbon Surface) */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-2">
              <KineticLabel text="SEC-05" />
              <span aria-hidden="true">·</span>
              <span>Diagnostic Signal Network</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF] mb-3">
              Your diagnostic journey, mapped clearly
            </h2>
            <p className="text-sm sm:text-base text-[#E8EDF2]/80 leading-relaxed">
              Follow each stage from initial test exploration through preparation, collection preference, local request planning, and understanding laboratory reports.
            </p>
          </div>

          <ErrorBoundary fallbackTitle="Diagnostic signal diagram unavailable">
            <DiagnosticSignalNetwork />
          </ErrorBoundary>
        </div>
      </section>

      {/* SECTION 6 — Laboratory Workflow Explorer */}
      <section className="bg-[#F7F9FC] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                <KineticLabel text="SEC-06" />
                <span aria-hidden="true">·</span>
                <span>Laboratory Workflow Explorer</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923] mb-3">
                How diagnostic specimens are generally handled
              </h2>
              <p className="text-sm sm:text-base text-[#596473] leading-relaxed">
                Step through the five educational phases of specimen handling from initial collection to professional review.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={LAB_IMAGES.clinicalLab.src}
                alt={LAB_IMAGES.clinicalLab.alt}
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>

          <ErrorBoundary fallbackTitle="Workflow explorer diagram unavailable">
            <WorkflowExplorer />
          </ErrorBoundary>
        </div>
      </section>

      {/* SECTION 7 — Home Collection */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SafeImage
                src={LAB_IMAGES.specimenKit.src}
                alt={LAB_IMAGES.specimenKit.alt}
                aspectClassName="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                  <KineticLabel text="SEC-07" />
                  <span aria-hidden="true">·</span>
                  <span>Home Sample Collection</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923] mb-3">
                  Prepare a home collection request cleanly
                </h2>
                <p className="text-base text-[#596473] leading-relaxed">
                  Organize your preferred test, locality, postal code format, and preferred collection window prior to contacting a laboratory service.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#DCE2E9] py-5">
                <div>
                  <span className="block font-mono-tech text-xs text-[#596473] mb-1">
                    01. Preference
                  </span>
                  <p className="text-xs text-[#151923] leading-relaxed">
                    Select test or panel and choose morning or daytime windows.
                  </p>
                </div>
                <div>
                  <span className="block font-mono-tech text-xs text-[#596473] mb-1">
                    02. Preparation
                  </span>
                  <p className="text-xs text-[#151923] leading-relaxed">
                    Review fasting and hydration notes relevant to your chosen test.
                  </p>
                </div>
                <div>
                  <span className="block font-mono-tech text-xs text-[#596473] mb-1">
                    03. Local Review
                  </span>
                  <p className="text-xs text-[#151923] leading-relaxed">
                    Form submissions stay in your browser; no live booking or coverage claim is made.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/home-collection"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152] transition-colors"
                >
                  <HomeIcon className="w-4 h-4" aria-hidden="true" />
                  <span>Open Home Collection Request</span>
                </Link>
                <Link
                  to="/preparation-guide"
                  className="px-5 py-3 border border-[#DCE2E9] text-sm font-medium text-[#151923] hover:border-[#111318]"
                >
                  Review Preparation Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — Preparation and Report Help */}
      <section className="bg-[#E8EDF2]/65 border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
              <KineticLabel text="SEC-08" />
              <span aria-hidden="true">·</span>
              <span>Patient Guidance</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923]">
              Preparation &amp; Report Assistance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#596473] mb-3">
                  <ClipboardCheck className="w-4 h-4 text-[#111318]" aria-hidden="true" />
                  <span>Test Preparation Center</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#151923] mb-3">
                  Fasting, hydration &amp; specimen checklists
                </h3>
                <p className="text-sm text-[#596473] leading-relaxed mb-5">
                  Look up test-specific preparation guidance, understand why fasting durations vary, check medication discussion points, and print general checklists.
                </p>
              </div>
              <Link
                to="/preparation-guide"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#151923] hover:text-[#FF6B35]"
              >
                <span>Open Preparation Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#596473] mb-3">
                  <FileText className="w-4 h-4 text-[#111318]" aria-hidden="true" />
                  <span>Report Education &amp; Support</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#151923] mb-3">
                  Understand report anatomy &amp; reference intervals
                </h3>
                <p className="text-sm text-[#596473] leading-relaxed mb-5">
                  Explore an interactive educational report layout explaining measurement units, laboratory comments, and why reference intervals vary across instruments.
                </p>
              </div>
              <Link
                to="/reports-help"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#151923] hover:text-[#FF6B35]"
              >
                <span>Explore Reports Help</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — Sample Collection Locations */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
                <KineticLabel text="SEC-09" />
                <span aria-hidden="true">·</span>
                <span>Illustrative Collection Centers</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151923] mb-3">
                Sample Collection Locations
              </h2>
              <p className="text-sm sm:text-base text-[#596473] leading-relaxed">
                Browse fictional collection-center entries showing illustrative localities, operating hours, and accessibility details.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={LAB_IMAGES.collectionLounge.src}
                alt={LAB_IMAGES.collectionLounge.alt}
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>

          <LocationDirectory />
        </div>
      </section>

      {/* SECTION 10 — Privacy and Responsible Diagnostics (Dark Graphite Surface) */}
      <section className="bg-[#1C2028] text-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
                <KineticLabel text="SEC-10" />
                <span aria-hidden="true">·</span>
                <span>Privacy &amp; Responsible Diagnostics</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#FFFFFF] mb-4">
                Built with respect for medical privacy
              </h2>
              <p className="text-sm sm:text-base text-[#E8EDF2]/80 leading-relaxed">
                Diagnostic information deserves careful stewardship, clear boundaries, and qualified medical interpretation.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-[#343B45] bg-[#111318] p-6">
                <ShieldCheck className="w-5 h-5 text-[#00D4FF] mb-3" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold mb-2">
                  Local-only request preparation
                </h3>
                <p className="text-sm text-[#E8EDF2]/75 leading-relaxed">
                  Forms on this website validate and summarize your selections locally in your browser. No personal details, health notes, or enquiries are transmitted to external servers.
                </p>
              </div>

              <div className="border border-[#343B45] bg-[#111318] p-6">
                <FileText className="w-5 h-5 text-[#FF6B35] mb-3" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold mb-2">
                  Professional medical interpretation
                </h3>
                <p className="text-sm text-[#E8EDF2]/75 leading-relaxed">
                  Laboratory measurements gain clinical meaning only when evaluated by a licensed clinician alongside symptoms, examination findings, and medical history.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
