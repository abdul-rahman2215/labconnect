import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, X, GitCompare, ArrowRight, RotateCcw } from 'lucide-react';
import {
  ALL_CATALOGUE_ITEMS,
  DIAGNOSTIC_CATEGORIES,
  DIAGNOSTIC_TESTS,
  HEALTH_PACKAGES,
  CatalogueItem,
  formatInr,
  getTestById,
} from '../data/diagnostics';
import { useLabContext } from '../context/LabContext';
import { ComparisonMatrix } from '../components/ComparisonMatrix';
import { KineticLabel } from '../components/KineticLabel';

type TabMode = 'all' | 'tests' | 'packages';
type PriceRange = 'all' | 'under-300' | '300-750' | 'above-750';
type SortMode = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export function TestsPackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToComparison, removeFromComparison, isInComparison, addPreselectedBookingId } =
    useLabContext();

  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';
  const initialTab = (searchParams.get('tab') as TabMode) || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<TabMode>(
    ['all', 'tests', 'packages'].includes(initialTab) ? initialTab : 'all'
  );
  const [category, setCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortMode>('name-asc');
  const [compareNotice, setCompareNotice] = useState('');

  useEffect(() => {
    document.title = 'Tests & Packages — LabConnect Diagnostics';
  }, []);

  // Sync URL query params if navigated from header/home/footer
  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('category');
    const tabParam = searchParams.get('tab') as TabMode | null;
    if (qParam !== null) setQuery(qParam);
    if (catParam !== null) setCategory(catParam);
    if (tabParam && ['all', 'tests', 'packages'].includes(tabParam)) {
      setTab(tabParam);
    }
  }, [searchParams]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = ALL_CATALOGUE_ITEMS.filter((item) => {
      if (tab === 'tests' && item.kind !== 'test') return false;
      if (tab === 'packages' && item.kind !== 'package') return false;
      if (category !== 'All' && item.category !== category) return false;

      if (priceRange === 'under-300' && item.illustrativePriceInr >= 300) return false;
      if (
        priceRange === '300-750' &&
        (item.illustrativePriceInr < 300 || item.illustrativePriceInr > 750)
      ) {
        return false;
      }
      if (priceRange === 'above-750' && item.illustrativePriceInr <= 750) return false;

      if (q) {
        const matchName = item.name.toLowerCase().includes(q);
        const matchCode = item.code.toLowerCase().includes(q);
        const matchAbbr =
          item.kind === 'test' && item.abbreviation
            ? item.abbreviation.toLowerCase().includes(q)
            : false;
        const matchCat = item.category.toLowerCase().includes(q);
        const matchKeywords = item.keywords.some((kw) => kw.toLowerCase().includes(q));
        if (!matchName && !matchCode && !matchAbbr && !matchCat && !matchKeywords) {
          return false;
        }
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'price-asc') return a.illustrativePriceInr - b.illustrativePriceInr;
      return b.illustrativePriceInr - a.illustrativePriceInr;
    });
  }, [query, tab, category, priceRange, sortBy]);

  const hasActiveFilters =
    query.trim() !== '' ||
    tab !== 'all' ||
    category !== 'All' ||
    priceRange !== 'all';

  const clearAllFilters = () => {
    setQuery('');
    setTab('all');
    setCategory('All');
    setPriceRange('all');
    setSortBy('name-asc');
    setSearchParams({});
  };

  const handleToggleCompare = (item: CatalogueItem) => {
    if (isInComparison(item.id)) {
      removeFromComparison(item.id);
      setCompareNotice('');
      return;
    }
    const res = addToComparison(item.id);
    if (!res.added && res.reason) {
      setCompareNotice(res.reason);
      window.setTimeout(() => setCompareNotice(''), 3500);
    } else {
      setCompareNotice('');
    }
  };

  const individualResults = filteredItems.filter((i) => i.kind === 'test');
  const packageResults = filteredItems.filter((i) => i.kind === 'package');

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
                <KineticLabel text="CAT-INDEX" />
                <span aria-hidden="true">·</span>
                <span>Diagnostic Catalogue</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                Tests &amp; Packages
              </h1>
              <p className="text-sm sm:text-base text-[#E8EDF2]/80 max-w-2xl leading-relaxed">
                Explore {DIAGNOSTIC_TESTS.length} illustrative individual diagnostic tests and {HEALTH_PACKAGES.length} screening panels. Listings serve as general reference information rather than individualized clinical recommendations.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-mono-tech text-xs text-[#E8EDF2]/70">
                All prices shown are illustrative INR values
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-5">
          {/* Tabs + Search + Sort */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Tests and Packages Tabs */}
            <div
              role="tablist"
              aria-label="Catalogue item type"
              className="lg:col-span-4 inline-flex border border-[#DCE2E9] bg-[#F7F9FC] p-1"
            >
              {(
                [
                  { id: 'all', label: `All (${ALL_CATALOGUE_ITEMS.length})` },
                  { id: 'tests', label: `Tests (${DIAGNOSTIC_TESTS.length})` },
                  { id: 'packages', label: `Packages (${HEALTH_PACKAGES.length})` },
                ] as { id: TabMode; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex-1 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    tab === t.id
                      ? 'bg-[#111318] text-[#FFFFFF]'
                      : 'text-[#596473] hover:text-[#151923]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="lg:col-span-5 relative">
              <label htmlFor="catalogue-search" className="sr-only">
                Search by test name or abbreviation
              </label>
              <Search
                className="w-4 h-4 text-[#596473] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, abbreviation (CBC, TSH, HbA1c), or keyword..."
                className="w-full pl-10 pr-8 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] placeholder-[#596473] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#596473] hover:text-[#151923]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="lg:col-span-3 flex items-center gap-2">
              <label htmlFor="catalogue-sort" className="text-xs text-[#596473] shrink-0">
                Sort:
              </label>
              <select
                id="catalogue-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="w-full px-3 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-xs font-medium text-[#151923] focus:border-[#00D4FF]"
              >
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="price-asc">Illustrative Price (Low to High)</option>
                <option value="price-desc">Illustrative Price (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Category & Price Filters */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-4 border-t border-[#DCE2E9]">
            <div className="lg:col-span-8 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCategory('All')}
                className={`px-2.5 py-1.5 text-xs font-medium border whitespace-nowrap ${
                  category === 'All'
                    ? 'bg-[#111318] text-[#FFFFFF] border-[#111318]'
                    : 'bg-[#FFFFFF] text-[#596473] border-[#DCE2E9] hover:text-[#151923]'
                }`}
              >
                All Categories
              </button>
              {DIAGNOSTIC_CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setCategory(cat.name)}
                  className={`px-2.5 py-1.5 text-xs font-medium border whitespace-nowrap ${
                    category === cat.name
                      ? 'bg-[#111318] text-[#FFFFFF] border-[#111318]'
                      : 'bg-[#FFFFFF] text-[#596473] border-[#DCE2E9] hover:text-[#151923]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="lg:col-span-4 flex items-center justify-start lg:justify-end gap-2">
              <label htmlFor="price-filter" className="text-xs text-[#596473] shrink-0">
                Price Range:
              </label>
              <select
                id="price-filter"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="px-3 py-1.5 bg-[#F7F9FC] border border-[#DCE2E9] text-xs font-medium text-[#151923]"
              >
                <option value="all">All Prices</option>
                <option value="under-300">Under ₹300</option>
                <option value="300-750">₹300 – ₹750</option>
                <option value="above-750">Above ₹750</option>
              </select>
            </div>
          </div>

          {/* Active Filters & Result Count Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DCE2E9] text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech font-semibold text-[#151923]">
                {filteredItems.length} {filteredItems.length === 1 ? 'Result' : 'Results'}
              </span>
              {hasActiveFilters && (
                <>
                  <span className="text-[#596473]" aria-hidden="true">·</span>
                  <span className="text-[#596473]">
                    Active filters:
                    {tab !== 'all' ? ` Type=${tab}` : ''}
                    {category !== 'All' ? ` · ${category}` : ''}
                    {priceRange !== 'all' ? ` · ${priceRange}` : ''}
                    {query.trim() ? ` · "${query.trim()}"` : ''}
                  </span>
                </>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All Filters</span>
              </button>
            )}
          </div>

          {compareNotice && (
            <div
              role="status"
              className="border border-[#FF6B35] bg-[#FF6B35]/10 px-4 py-2.5 text-xs font-medium text-[#151923]"
            >
              {compareNotice}
            </div>
          )}
        </div>
      </section>

      {/* Main Catalogue Output */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-12">
        {filteredItems.length === 0 ? (
          <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-10 text-center space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#151923]">
              No matching tests or packages
            </h2>
            <p className="text-sm text-[#596473] max-w-md mx-auto">
              Adjust your search keyword, category filter, or price range to view available diagnostic entries.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111318] text-[#FFFFFF] text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <>
            {/* Health Packages Editorial Modules */}
            {packageResults.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-5">
                  <h2 className="font-display text-2xl font-bold text-[#151923]">
                    Health Packages ({packageResults.length})
                  </h2>
                  <span className="font-mono-tech text-xs text-[#596473]">
                    Illustrative Screening Panels
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {packageResults.map((pkg) => {
                    if (pkg.kind !== 'package') return null;
                    const compared = isInComparison(pkg.id);
                    const testNames = pkg.includedTestIds
                      .map((tid) => getTestById(tid)?.name)
                      .filter(Boolean);
                    return (
                      <article
                        key={pkg.id}
                        className="border border-[#DCE2E9] bg-[#FFFFFF] flex flex-col justify-between"
                      >
                        <div className="p-6">
                          <div className="flex items-center justify-between text-xs font-mono-tech text-[#596473] mb-2">
                            <span>{pkg.code}</span>
                            <span>{pkg.includedTestIds.length} Tests Included</span>
                          </div>
                          <h3 className="font-display text-xl font-semibold text-[#151923] mb-2">
                            <Link to={`/tests/${pkg.id}`} className="hover:underline">
                              {pkg.name}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#596473] mb-3">{pkg.category}</p>
                          <p className="text-sm text-[#151923] leading-relaxed mb-4">
                            {pkg.generalPurpose}
                          </p>
                          <div className="border-t border-[#DCE2E9] pt-3 text-xs text-[#596473]">
                            <strong className="text-[#151923]">Includes:</strong>{' '}
                            {testNames.join(' · ')}
                          </div>
                        </div>

                        <div className="border-t border-[#DCE2E9] bg-[#F7F9FC] p-5 space-y-3">
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs text-[#596473]">{pkg.fastingStatus}</span>
                            <span className="font-mono-tech text-lg font-bold text-[#151923]">
                              {formatInr(pkg.illustrativePriceInr)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Link
                              to={`/tests/${pkg.id}`}
                              className="px-3 py-2 border border-[#DCE2E9] bg-[#FFFFFF] text-xs font-medium text-[#151923] hover:border-[#111318]"
                            >
                              Details
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleToggleCompare(pkg)}
                              className={`inline-flex items-center gap-1 px-3 py-2 border text-xs font-medium ${
                                compared
                                  ? 'bg-[#111318] text-[#00D4FF] border-[#111318]'
                                  : 'bg-[#FFFFFF] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                              }`}
                            >
                              <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{compared ? 'Comparing' : 'Compare'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                addPreselectedBookingId(pkg.id);
                                navigate(`/book-a-test?item=${encodeURIComponent(pkg.id)}`);
                              }}
                              className="ml-auto px-3.5 py-2 bg-[#FF6B35] text-[#111318] text-xs font-semibold hover:bg-[#FF8152]"
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Structured Catalogue Table / Rows for Individual Tests */}
            {individualResults.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-5">
                  <h2 className="font-display text-2xl font-bold text-[#151923]">
                    Individual Diagnostic Tests ({individualResults.length})
                  </h2>
                  <span className="font-mono-tech text-xs text-[#596473]">
                    Structured Catalogue Rows
                  </span>
                </div>

                <div className="border border-[#DCE2E9] bg-[#FFFFFF] divide-y divide-[#DCE2E9]">
                  {/* Table Header on Desktop */}
                  <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-5 py-3 bg-[#F7F9FC] font-mono-tech text-[11px] text-[#596473]">
                    <div className="col-span-4">Test &amp; Identifier</div>
                    <div className="col-span-2">Category</div>
                    <div className="col-span-2">Specimen &amp; Prep</div>
                    <div className="col-span-1 text-right">Price</div>
                    <div className="col-span-3 text-right">Actions</div>
                  </div>

                  {individualResults.map((item) => {
                    if (item.kind !== 'test') return null;
                    const compared = isInComparison(item.id);
                    return (
                      <div
                        key={item.id}
                        className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#F7F9FC]/75 transition-colors"
                      >
                        <div className="lg:col-span-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#596473] mb-1">
                            <span>{item.code}</span>
                            {item.abbreviation && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#151923] font-medium">
                                  {item.abbreviation}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="font-display text-lg font-semibold text-[#151923]">
                            <Link
                              to={`/tests/${item.id}`}
                              className="hover:text-[#007A99] transition-colors"
                            >
                              {item.name}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#596473] mt-1 leading-relaxed">
                            {item.generalPurpose}
                          </p>
                        </div>

                        <div className="lg:col-span-2 text-xs text-[#151923] font-medium">
                          {item.category}
                        </div>

                        <div className="lg:col-span-2 text-xs space-y-1">
                          <span className="block text-[#151923]">{item.specimenType}</span>
                          <span className="block font-mono-tech text-[11px] text-[#596473]">
                            {item.fastingStatus}
                          </span>
                        </div>

                        <div className="lg:col-span-1 lg:text-right font-mono-tech text-base font-bold text-[#151923]">
                          {formatInr(item.illustrativePriceInr)}
                        </div>

                        <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2">
                          <Link
                            to={`/tests/${item.id}`}
                            className="inline-flex items-center gap-1 px-3 py-2 border border-[#DCE2E9] bg-[#FFFFFF] text-xs font-medium text-[#151923] hover:border-[#111318] whitespace-nowrap"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(item)}
                            aria-pressed={compared}
                            className={`inline-flex items-center gap-1 px-3 py-2 border text-xs font-medium whitespace-nowrap ${
                              compared
                                ? 'bg-[#111318] text-[#00D4FF] border-[#111318]'
                                : 'bg-[#FFFFFF] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                            }`}
                          >
                            <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{compared ? 'Comparing' : 'Compare'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              addPreselectedBookingId(item.id);
                              navigate(`/book-a-test?item=${encodeURIComponent(item.id)}`);
                            }}
                            className="px-3.5 py-2 bg-[#FF6B35] text-[#111318] text-xs font-semibold hover:bg-[#FF8152] whitespace-nowrap"
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* Comparison Matrix Section */}
        <div className="pt-6">
          <ComparisonMatrix />
        </div>
      </section>
    </div>
  );
}
