import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ArrowRight, Pause, Play } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ALL_CATALOGUE_ITEMS, formatInr } from '../data/diagnostics';
import { useLabContext } from '../context/LabContext';
import { ComparisonTray } from './ComparisonTray';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Tests & Packages', to: '/tests-packages' },
  { label: 'Home Collection', to: '/home-collection' },
  { label: 'Preparation Guide', to: '/preparation-guide' },
  { label: 'Reports Help', to: '/reports-help' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { motionPaused, toggleMotionPaused } = useLabContext();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);

  // Close menus on route navigation & restore scroll
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Escape-key dismissal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (searchOpen) {
          setSearchOpen(false);
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, mobileMenuOpen]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const trimmed = searchQuery.trim().toLowerCase();
  const searchResults = trimmed
    ? ALL_CATALOGUE_ITEMS.filter((item) => {
        const inName = item.name.toLowerCase().includes(trimmed);
        const inAbbr =
          item.kind === 'test' && item.abbreviation
            ? item.abbreviation.toLowerCase().includes(trimmed)
            : false;
        const inCat = item.category.toLowerCase().includes(trimmed);
        const inKeywords = item.keywords.some((k) => k.toLowerCase().includes(trimmed));
        return inName || inAbbr || inCat || inKeywords;
      }).slice(0, 7)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#151923]">
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#00D4FF] focus:text-[#111318] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Global Header */}
      <header className="sticky top-0 z-40 bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Identity */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00D4FF]"
          >
            <BrandMark variant="dark" size={24} />
            <span className="font-display text-lg font-bold tracking-tight text-[#FFFFFF]">
              LabConnect
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#00D4FF]'
                      : 'text-[#E8EDF2]/85 hover:text-[#FFFFFF]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#00D4FF]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search Trigger, Primary Book a Test CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-controls="header-test-search"
              aria-label="Search tests and packages"
              className="p-2 border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#00D4FF] hover:text-[#FFFFFF] transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <Link
              to="/book-a-test"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF6B35] text-[#111318] text-xs font-semibold hover:bg-[#FF8152] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book a Test</span>
            </Link>

            <button
              ref={mobileMenuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 border border-[#343B45] bg-[#1C2028] text-[#FFFFFF] hover:border-[#00D4FF]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Header Quick Test Search Panel */}
        {searchOpen && (
          <div
            id="header-test-search"
            role="search"
            aria-label="Quick diagnostic test search"
            className="border-t border-[#343B45] bg-[#1C2028] px-4 sm:px-6 lg:px-10 py-4"
          >
            <div className="max-w-[960px] mx-auto">
              <div className="flex items-center gap-2">
                <label htmlFor="global-search-input" className="sr-only">
                  Search diagnostic tests, abbreviations, or packages
                </label>
                <input
                  ref={searchInputRef}
                  id="global-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      navigate(`/tests-packages?q=${encodeURIComponent(searchQuery.trim())}`);
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Search by test name, abbreviation (e.g., CBC, HbA1c, TSH), or package..."
                  className="w-full px-3.5 py-2.5 bg-[#111318] border border-[#343B45] text-sm text-[#FFFFFF] placeholder-[#E8EDF2]/50 focus:border-[#00D4FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery.trim()) {
                      navigate(`/tests-packages?q=${encodeURIComponent(searchQuery.trim())}`);
                      setSearchOpen(false);
                    } else {
                      navigate('/tests-packages');
                      setSearchOpen(false);
                    }
                  }}
                  className="px-4 py-2.5 bg-[#00D4FF] text-[#111318] text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#33DDFF]"
                >
                  View Catalogue
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search panel"
                  className="p-2.5 border border-[#343B45] text-[#E8EDF2] hover:text-[#FFFFFF]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {trimmed && (
                <div className="mt-3 border border-[#343B45] bg-[#111318] divide-y divide-[#343B45]">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          navigate(`/tests/${item.id}`);
                          setSearchOpen(false);
                        }}
                        className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-4 hover:bg-[#1C2028] transition-colors"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#FFFFFF]">
                            {item.name}
                          </span>
                          <span className="ml-2 font-mono-tech text-xs text-[#00D4FF]">
                            {item.kind === 'test' && item.abbreviation
                              ? item.abbreviation
                              : item.code}
                          </span>
                          <span className="block text-xs text-[#E8EDF2]/65">
                            {item.category} · {item.kind === 'package' ? 'Package' : 'Individual Test'}
                          </span>
                        </div>
                        <span className="font-mono-tech text-xs text-[#E8EDF2] shrink-0">
                          {formatInr(item.illustrativePriceInr)}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-xs text-[#E8EDF2]/75">
                      No matching diagnostic tests found for "{searchQuery}".
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-[#343B45] bg-[#111318] px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1C2028] text-[#00D4FF]'
                      : 'text-[#E8EDF2] hover:bg-[#1C2028]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-[#343B45]">
              <Link
                to="/book-a-test"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold"
              >
                <span>Book a Test</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Unobtrusive Comparison Selection Tray */}
      <ComparisonTray />

      {/* Editorial Scientific Footer */}
      <footer className="bg-[#111318] text-[#E8EDF2] border-t border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#343B45]">
            {/* Brand & Motion Control */}
            <div className="md:col-span-4 space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <BrandMark variant="dark" size={24} />
                <span className="font-display text-lg font-bold text-[#FFFFFF]">
                  LabConnect
                </span>
              </Link>
              <p className="text-sm text-[#E8EDF2]/80 leading-relaxed max-w-sm">
                Medical Laboratory &amp; Diagnostics. Precision in every detail — structured diagnostic information, preparation guidance, and transparent collection request planning.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleMotionPaused}
                  aria-pressed={motionPaused}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono-tech border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#00D4FF] transition-colors"
                >
                  {motionPaused ? (
                    <>
                      <Play className="w-3 h-3 text-[#00D4FF]" aria-hidden="true" />
                      <span>Resume Interface Motion</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 text-[#00D4FF]" aria-hidden="true" />
                      <span>Pause Interface Motion</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 space-y-3">
              <h2 className="font-mono-tech text-xs text-[#00D4FF]">Navigation</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/tests-packages" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Tests &amp; Packages
                  </Link>
                </li>
                <li>
                  <Link to="/home-collection" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Home Collection
                  </Link>
                </li>
                <li>
                  <Link to="/preparation-guide" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Preparation Guide
                  </Link>
                </li>
                <li>
                  <Link to="/book-a-test" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Book a Test
                  </Link>
                </li>
                <li>
                  <Link to="/reports-help" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Reports Help
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FFFFFF] text-[#E8EDF2]/80">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Test Categories */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-mono-tech text-xs text-[#00D4FF]">Diagnostic Categories</h2>
              <ul className="space-y-2 text-sm">
                {[
                  'Hematology',
                  'Clinical Biochemistry',
                  'Thyroid Testing',
                  'Diabetes Monitoring',
                  'Liver Function',
                  'Kidney Function',
                  'Lipid Testing',
                  'Nutritional Markers',
                ].map((cat) => (
                  <li key={cat}>
                    <Link
                      to={`/tests-packages?category=${encodeURIComponent(cat)}`}
                      className="hover:text-[#FFFFFF] text-[#E8EDF2]/80"
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fictional Centers & Contact */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-mono-tech text-xs text-[#00D4FF]">
                Illustrative Centers &amp; Support
              </h2>
              <div className="space-y-2 text-sm text-[#E8EDF2]/80">
                <p>North Ridge Pavilion · Bengaluru (Illustrative)</p>
                <p>Central Axis Center · Mumbai (Illustrative)</p>
                <p>Arboretum Suite · New Delhi (Illustrative)</p>
                <p className="pt-2 font-mono-tech text-xs text-[#E8EDF2]">
                  support@labconnect.example
                </p>
                <p className="font-mono-tech text-xs text-[#E8EDF2]">
                  +91 80 0000 0190 (Illustrative)
                </p>
              </div>
            </div>
          </div>

          {/* Privacy & Medical Disclaimer */}
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-[#E8EDF2]/70 leading-relaxed">
            <div className="lg:col-span-8 space-y-2">
              <p>
                <strong className="text-[#FFFFFF]">Medical Information Disclaimer:</strong>{' '}
                Catalogue listings, preparation guidance, and scientific visualizations are provided for general educational clarity only. They do not constitute medical advice, clinical diagnosis, or personalized test recommendations. Always consult a qualified healthcare clinician regarding laboratory investigations and report interpretation.
              </p>
              <p>
                <strong className="text-[#FFFFFF]">Privacy &amp; Local Request Notice:</strong>{' '}
                All test request, home collection, and enquiry forms operate locally within your browser session for review. No personal details are transmitted externally or stored in persistent records.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right flex flex-col justify-end">
              <p className="font-mono-tech text-xs text-[#E8EDF2]/80">
                © {new Date().getFullYear()} LabConnect Diagnostics
              </p>
              <p className="mt-1">All catalogue pricing and locations are illustrative.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
