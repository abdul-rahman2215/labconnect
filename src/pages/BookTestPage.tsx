import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_CATALOGUE_ITEMS,
  DIAGNOSTIC_TESTS,
  HEALTH_PACKAGES,
  formatInr,
  getCatalogueItemById,
  getTestById,
} from '../data/diagnostics';
import { COLLECTION_LOCATIONS } from '../data/locations';
import { useLabContext } from '../context/LabContext';
import { KineticLabel } from '../components/KineticLabel';

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

type BookingStage = 1 | 2 | 3 | 4 | 5;

export function BookTestPage() {
  const [searchParams] = useSearchParams();
  const {
    preselectedBookingIds,
    setPreselectedBookingIds,
    preselectedCenterId,
    prefersReducedMotion,
    motionPaused,
  } = useLabContext();

  const itemParam = searchParams.get('item');
  const centerParam = searchParams.get('center');

  const [stage, setStage] = useState<BookingStage>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const combined = new Set<string>(preselectedBookingIds);
    if (itemParam && getCatalogueItemById(itemParam)) {
      combined.add(itemParam);
    }
    return Array.from(combined);
  });

  const [testSearch, setTestSearch] = useState('');
  const [collectionType, setCollectionType] = useState<'center' | 'home'>(
    centerParam || preselectedCenterId ? 'center' : 'center'
  );
  const [selectedCenterId, setSelectedCenterId] = useState<string>(
    centerParam || preselectedCenterId || COLLECTION_LOCATIONS[0].id
  );
  const [homeCity, setHomeCity] = useState('');
  const [homeLocality, setHomeLocality] = useState('');
  const [homePostalCode, setHomePostalCode] = useState('');

  const [preferredDate, setPreferredDate] = useState('');
  const [preferredPeriod, setPreferredPeriod] = useState('Morning (07:00–10:00)');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [stageError, setStageError] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    document.title = 'Book a Test — LabConnect Diagnostics';
  }, []);

  useEffect(() => {
    if (itemParam && getCatalogueItemById(itemParam)) {
      setSelectedIds((prev) => (prev.includes(itemParam) ? prev : [...prev, itemParam]));
    }
  }, [itemParam]);

  const selectedItems = useMemo(
    () =>
      selectedIds
        .map((id) => getCatalogueItemById(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [selectedIds]
  );

  const illustrativeTotal = selectedItems.reduce(
    (sum, item) => sum + item.illustrativePriceInr,
    0
  );

  // Detect overlapping individual tests inside selected packages
  const overlappingWarnings = useMemo(() => {
    const selectedPackages = selectedItems.filter((i) => i.kind === 'package');
    const selectedIndividualIds = new Set(
      selectedItems.filter((i) => i.kind === 'test').map((i) => i.id)
    );
    const overlaps: { testName: string; packageName: string }[] = [];
    selectedPackages.forEach((pkg) => {
      if (pkg.kind !== 'package') return;
      pkg.includedTestIds.forEach((tid) => {
        if (selectedIndividualIds.has(tid)) {
          const t = getTestById(tid);
          if (t) {
            overlaps.push({ testName: t.name, packageName: pkg.name });
          }
        }
      });
    });
    return overlaps;
  }, [selectedItems]);

  const filteredCatalogue = useMemo(() => {
    const q = testSearch.trim().toLowerCase();
    if (!q) return ALL_CATALOGUE_ITEMS;
    return ALL_CATALOGUE_ITEMS.filter((item) => {
      const abbr =
        item.kind === 'test' && item.abbreviation
          ? item.abbreviation.toLowerCase()
          : '';
      return (
        item.name.toLowerCase().includes(q) ||
        abbr.includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [testSearch]);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setStageError('');
  };

  const today = getTodayIso();

  const validateAndNext = () => {
    setStageError('');
    setFieldErrors({});

    if (stage === 1) {
      if (selectedIds.length === 0) {
        setStageError('Please select at least one diagnostic test or health package to continue.');
        return;
      }
      setStage(2);
    } else if (stage === 2) {
      if (collectionType === 'center') {
        if (!selectedCenterId) {
          setStageError('Select an illustrative collection center preference.');
          return;
        }
      } else {
        const errs: Record<string, string> = {};
        if (!homeCity.trim()) errs.homeCity = 'Enter city.';
        if (!homeLocality.trim()) errs.homeLocality = 'Enter general locality.';
        if (!/^[1-9][0-9]{5}$/.test(homePostalCode.trim())) {
          errs.homePostalCode = 'Enter a valid 6-digit postal code.';
        }
        if (Object.keys(errs).length > 0) {
          setFieldErrors(errs);
          return;
        }
      }
      setStage(3);
    } else if (stage === 3) {
      const errs: Record<string, string> = {};
      if (!preferredDate) {
        errs.preferredDate = 'Select a preferred date.';
      } else if (preferredDate < today) {
        errs.preferredDate = 'Preferred date cannot be in the past.';
      }
      if (!fullName.trim() || fullName.trim().length < 2) {
        errs.fullName = 'Enter your full name.';
      }
      const cleanPhone = phone.replace(/[\s\-+()]/g, '');
      if (!/^[0-9]{10,13}$/.test(cleanPhone)) {
        errs.phone = 'Enter a valid 10-digit phone number.';
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errs.email = 'Enter a valid email address or leave blank.';
      }
      if (!privacyAccepted) {
        errs.privacyAccepted = 'Please acknowledge the local-only request statement.';
      }
      if (Object.keys(errs).length > 0) {
        setFieldErrors(errs);
        return;
      }
      setStage(4);
    } else if (stage === 4) {
      setStage(5);
    }
  };

  const handleReset = () => {
    setSelectedIds([]);
    setPreselectedBookingIds([]);
    setTestSearch('');
    setCollectionType('center');
    setSelectedCenterId(COLLECTION_LOCATIONS[0].id);
    setHomeCity('');
    setHomeLocality('');
    setHomePostalCode('');
    setPreferredDate('');
    setPreferredPeriod('Morning (07:00–10:00)');
    setFullName('');
    setPhone('');
    setEmail('');
    setPrivacyAccepted(false);
    setStageError('');
    setFieldErrors({});
    setStage(1);
  };

  const selectedCenter = COLLECTION_LOCATIONS.find((c) => c.id === selectedCenterId);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-2">
            <KineticLabel text="REQ-FLOW" />
            <span aria-hidden="true">·</span>
            <span>5-Stage Diagnostic Request Preparation</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Book a Test Request
          </h1>
          <p className="text-sm text-[#E8EDF2]/80 mt-2 max-w-2xl">
            Prepare an illustrative test request summary in five structured steps. No booking is confirmed, no payment is collected, and no personal details leave your browser.
          </p>
        </div>
      </section>

      {/* Stage Stepper */}
      <div className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <ol className="grid grid-cols-5 divide-x divide-[#DCE2E9] border-l border-r border-[#DCE2E9]">
            {[
              { num: 1, label: 'Select Tests' },
              { num: 2, label: 'Collection' },
              { num: 3, label: 'Visit Details' },
              { num: 4, label: 'Review' },
              { num: 5, label: 'Confirmation' },
            ].map((s) => {
              const active = stage === s.num;
              const complete = stage > s.num;
              return (
                <li
                  key={s.num}
                  className={`px-3 py-3.5 text-left ${
                    active
                      ? 'bg-[#111318] text-[#FFFFFF]'
                      : complete
                      ? 'bg-[#F7F9FC] text-[#151923]'
                      : 'bg-[#FFFFFF] text-[#596473]'
                  }`}
                >
                  <span
                    className={`block font-mono-tech text-[11px] ${
                      active ? 'text-[#00D4FF]' : 'text-[#596473]'
                    }`}
                  >
                    0{s.num}
                  </span>
                  <span className="block text-xs font-semibold truncate mt-0.5">
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Main Layout */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Stage Panel */}
          <div className="lg:col-span-8">
            {stage === 1 && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#151923] mb-1">
                    Stage 1 — Select Diagnostic Tests or Packages
                  </h2>
                  <p className="text-sm text-[#596473]">
                    Choose one or more individual tests ({DIAGNOSTIC_TESTS.length}) or illustrative screening packages ({HEALTH_PACKAGES.length}).
                  </p>
                </div>

                {/* Search */}
                <div className="relative">
                  <label htmlFor="booking-test-search" className="sr-only">
                    Search tests or packages to add
                  </label>
                  <Search
                    className="w-4 h-4 text-[#596473] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-test-search"
                    type="search"
                    value={testSearch}
                    onChange={(e) => setTestSearch(e.target.value)}
                    placeholder="Search test name, abbreviation (CBC, TSH, HbA1c), or package..."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {/* Overlapping Test Advisory (informational only; does not auto-remove) */}
                {overlappingWarnings.length > 0 && (
                  <div
                    role="note"
                    className="border border-[#FF6B35] bg-[#FF6B35]/10 p-4 text-xs text-[#151923] space-y-1"
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                      <span>Overlap Notice</span>
                    </p>
                    {overlappingWarnings.map((w, i) => (
                      <p key={i}>
                        <strong>{w.testName}</strong> is also included inside{' '}
                        <strong>{w.packageName}</strong>. You may keep both if specifically requested by your clinician, or remove the individual item from your summary.
                      </p>
                    ))}
                  </div>
                )}

                {/* Selectable Catalogue List */}
                <div className="max-h-[420px] overflow-y-auto border border-[#DCE2E9] divide-y divide-[#DCE2E9]">
                  {filteredCatalogue.length === 0 ? (
                    <p className="p-4 text-sm text-[#596473]">
                      No matching tests or packages found.
                    </p>
                  ) : (
                    filteredCatalogue.map((item) => {
                      const isSelected = selectedIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`p-4 flex items-center justify-between gap-4 ${
                            isSelected ? 'bg-[#00D4FF]/[0.06]' : 'bg-[#FFFFFF]'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#596473]">
                              <span>{item.code}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.kind === 'package' ? 'Package' : 'Test'}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.category}</span>
                            </div>
                            <p className="text-sm font-semibold text-[#151923] mt-0.5">
                              {item.name}
                              {item.kind === 'test' && item.abbreviation
                                ? ` (${item.abbreviation})`
                                : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-mono-tech text-sm font-semibold text-[#151923]">
                              {formatInr(item.illustrativePriceInr)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              aria-pressed={isSelected}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#111318] text-[#00D4FF] border-[#111318]'
                                  : 'bg-[#F7F9FC] text-[#151923] border-[#DCE2E9] hover:border-[#111318]'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Remove</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Select</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {stage === 2 && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#151923] mb-1">
                    Stage 2 — Collection Preference
                  </h2>
                  <p className="text-sm text-[#596473]">
                    Choose an illustrative collection center preference or general locality for home collection. Neither option represents verified live slot availability.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setCollectionType('center')}
                    aria-pressed={collectionType === 'center'}
                    className={`p-5 text-left border transition-colors ${
                      collectionType === 'center'
                        ? 'bg-[#111318] text-[#FFFFFF] border-[#00D4FF]'
                        : 'bg-[#F7F9FC] text-[#151923] border-[#DCE2E9]'
                    }`}
                  >
                    <span className="block font-mono-tech text-xs text-[#00D4FF] mb-1">
                      Option A
                    </span>
                    <span className="block font-display text-lg font-semibold">
                      Collection Center Preference
                    </span>
                    <span
                      className={`block text-xs mt-1 ${
                        collectionType === 'center' ? 'text-[#E8EDF2]/80' : 'text-[#596473]'
                      }`}
                    >
                      Select one of the fictional collection center entries.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCollectionType('home')}
                    aria-pressed={collectionType === 'home'}
                    className={`p-5 text-left border transition-colors ${
                      collectionType === 'home'
                        ? 'bg-[#111318] text-[#FFFFFF] border-[#00D4FF]'
                        : 'bg-[#F7F9FC] text-[#151923] border-[#DCE2E9]'
                    }`}
                  >
                    <span className="block font-mono-tech text-xs text-[#00D4FF] mb-1">
                      Option B
                    </span>
                    <span className="block font-display text-lg font-semibold">
                      Home Collection Preference
                    </span>
                    <span
                      className={`block text-xs mt-1 ${
                        collectionType === 'home' ? 'text-[#E8EDF2]/80' : 'text-[#596473]'
                      }`}
                    >
                      Specify city, general locality, and 6-digit postal code format.
                    </span>
                  </button>
                </div>

                {collectionType === 'center' ? (
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-[#151923]">
                      Select Fictional Collection Center
                    </label>
                    <div className="divide-y divide-[#DCE2E9] border border-[#DCE2E9]">
                      {COLLECTION_LOCATIONS.map((loc) => (
                        <label
                          key={loc.id}
                          className={`flex items-start gap-3 p-4 cursor-pointer ${
                            selectedCenterId === loc.id ? 'bg-[#F7F9FC]' : 'bg-[#FFFFFF]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="booking-center"
                            checked={selectedCenterId === loc.id}
                            onChange={() => setSelectedCenterId(loc.id)}
                            className="mt-1 accent-[#111318]"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#151923]">
                              {loc.name}
                            </span>
                            <span className="block text-xs text-[#596473]">
                              {loc.city} · {loc.locality}
                            </span>
                            <span className="block font-mono-tech text-[11px] text-[#596473] mt-0.5">
                              {loc.illustrativeHours}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label htmlFor="bk-city" className="block text-xs font-semibold text-[#151923] mb-1.5">
                        City <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="bk-city"
                        type="text"
                        value={homeCity}
                        onChange={(e) => setHomeCity(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                      />
                      {fieldErrors.homeCity && (
                        <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.homeCity}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bk-locality" className="block text-xs font-semibold text-[#151923] mb-1.5">
                        General Locality <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="bk-locality"
                        type="text"
                        value={homeLocality}
                        onChange={(e) => setHomeLocality(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                      />
                      {fieldErrors.homeLocality && (
                        <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.homeLocality}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bk-postal" className="block text-xs font-semibold text-[#151923] mb-1.5">
                        6-Digit Postal Code <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="bk-postal"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={homePostalCode}
                        onChange={(e) => setHomePostalCode(e.target.value)}
                        placeholder="e.g., 560038"
                        className="w-full px-3 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] font-mono-tech text-sm"
                      />
                      {fieldErrors.homePostalCode && (
                        <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.homePostalCode}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {stage === 3 && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#151923] mb-1">
                    Stage 3 — Visit Preferences &amp; Contact Information
                  </h2>
                  <p className="text-sm text-[#596473]">
                    Provide preferred date, period, and contact details for local summary preparation only.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="bk-date" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Preferred Date <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      min={today}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] font-mono-tech text-sm"
                    />
                    {fieldErrors.preferredDate && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-period" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Preferred Period <span className="text-[#B42318]">*</span>
                    </label>
                    <select
                      id="bk-period"
                      value={preferredPeriod}
                      onChange={(e) => setPreferredPeriod(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    >
                      <option value="Morning (07:00–10:00)">Morning (07:00–10:00)</option>
                      <option value="Midday (10:00–13:00)">Midday (10:00–13:00)</option>
                      <option value="Afternoon (14:00–17:00)">Afternoon (14:00–17:00)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bk-name" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Full Name <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    />
                    {fieldErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Phone Number <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    />
                    {fieldErrors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="bk-email" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm"
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{fieldErrors.email}</p>
                    )}
                  </div>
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
                      I acknowledge that this step prepares a local-only test request summary in my browser. No medical records, prescriptions, identification numbers, or payment credentials are requested or stored.
                    </span>
                  </label>
                  {fieldErrors.privacyAccepted && (
                    <p role="alert" className="mt-2 text-xs text-[#B42318]">{fieldErrors.privacyAccepted}</p>
                  )}
                </div>
              </div>
            )}

            {stage === 4 && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#151923] mb-1">
                    Stage 4 — Review Your Request Details
                  </h2>
                  <p className="text-sm text-[#596473]">
                    Verify all selections below or edit any earlier stage before viewing your local confirmation.
                  </p>
                </div>

                {/* Selected Tests Review */}
                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[#596473]">Selected Items</span>
                    <button
                      type="button"
                      onClick={() => setStage(1)}
                      className="text-xs font-semibold text-[#007A99] hover:underline"
                    >
                      Edit Tests
                    </button>
                  </div>
                  <ul className="divide-y divide-[#DCE2E9] border-t border-[#DCE2E9]">
                    {selectedItems.map((item) => (
                      <li key={item.id} className="py-2 flex items-center justify-between text-sm">
                        <span>{item.name}</span>
                        <span className="font-mono-tech font-semibold">
                          {formatInr(item.illustrativePriceInr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[#DCE2E9] flex items-center justify-between font-bold text-sm">
                    <span>Illustrative Total</span>
                    <span className="font-mono-tech text-base">{formatInr(illustrativeTotal)}</span>
                  </div>
                </div>

                {/* Collection Review */}
                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[#596473]">Collection Preference</span>
                    <button
                      type="button"
                      onClick={() => setStage(2)}
                      className="text-xs font-semibold text-[#007A99] hover:underline"
                    >
                      Edit Preference
                    </button>
                  </div>
                  {collectionType === 'center' ? (
                    <p className="text-sm font-semibold text-[#151923]">
                      Collection Center: {selectedCenter?.name} ({selectedCenter?.city})
                    </p>
                  ) : (
                    <p className="text-sm font-semibold text-[#151923]">
                      Home Collection: {homeLocality}, {homeCity} — {homePostalCode}
                    </p>
                  )}
                </div>

                {/* Visit & Contact Review */}
                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[#596473]">Visit &amp; Contact</span>
                    <button
                      type="button"
                      onClick={() => setStage(3)}
                      className="text-xs font-semibold text-[#007A99] hover:underline"
                    >
                      Edit Visit Details
                    </button>
                  </div>
                  <p className="text-sm text-[#151923]">
                    <strong>Date &amp; Period:</strong> {preferredDate} · {preferredPeriod}
                  </p>
                  <p className="text-sm text-[#151923]">
                    <strong>Contact:</strong> {fullName} · {phone}
                    {email ? ` · ${email}` : ''}
                  </p>
                </div>
              </div>
            )}

            {stage === 5 && (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#237A57] bg-[#FFFFFF] p-8 space-y-6"
              >
                {/* Geometric connected-line check animation */}
                <div className="flex items-center gap-4">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="44"
                      height="44"
                      fill="#237A57"
                      fillOpacity="0.1"
                      stroke="#237A57"
                      strokeWidth="1.8"
                    />
                    <polyline
                      points="14,25 21,32 34,17"
                      fill="none"
                      stroke="#237A57"
                      strokeWidth="2.5"
                      strokeDasharray={prefersReducedMotion || motionPaused ? undefined : '40'}
                      style={
                        prefersReducedMotion || motionPaused
                          ? undefined
                          : { animation: 'labconnectCheckDraw 450ms ease-out forwards' }
                      }
                    />
                  </svg>
                  <div>
                    <span className="block font-mono-tech text-xs text-[#237A57] font-semibold">
                      Stage 5 — Local Summary Complete
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#151923]">
                      Your diagnostic test request details have been prepared. No test has been booked, payment collected, or information transmitted.
                    </h2>
                  </div>
                </div>

                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-5 text-sm space-y-2">
                  <p>
                    <strong>Prepared Items ({selectedItems.length}):</strong>{' '}
                    {selectedItems.map((i) => i.name).join(', ')}
                  </p>
                  <p>
                    <strong>Illustrative Total:</strong>{' '}
                    <span className="font-mono-tech font-semibold">
                      {formatInr(illustrativeTotal)}
                    </span>
                  </p>
                  <p>
                    <strong>Preferred Schedule:</strong> {preferredDate} · {preferredPeriod}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/tests-packages"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#111318] text-[#FFFFFF] text-sm font-semibold"
                  >
                    <span>Explore Catalogue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#DCE2E9] text-sm font-medium text-[#151923] hover:border-[#111318]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare Another Request</span>
                  </button>
                </div>
                <style>{`
                  @keyframes labconnectCheckDraw {
                    from { stroke-dashoffset: 40; }
                    to { stroke-dashoffset: 0; }
                  }
                `}</style>
              </div>
            )}

            {/* Stage Error + Navigation Footer */}
            {stage < 5 && (
              <div className="mt-6 space-y-4">
                {stageError && (
                  <div
                    role="alert"
                    className="border border-[#B42318] bg-[#B42318]/10 px-4 py-3 text-xs font-medium text-[#B42318] flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{stageError}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  {stage > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setStageError('');
                        setStage((s) => (s - 1) as BookingStage);
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-3 border border-[#DCE2E9] bg-[#FFFFFF] text-sm font-medium text-[#151923] hover:border-[#111318]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={validateAndNext}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
                  >
                    <span>{stage === 4 ? 'Prepare Final Summary' : 'Continue'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Live Request Summary */}
          <aside className="lg:col-span-4 border border-[#DCE2E9] bg-[#FFFFFF] p-6 space-y-4">
            <div className="border-b border-[#DCE2E9] pb-3 flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#596473]">
                Request Summary
              </span>
              <span className="font-mono-tech text-xs font-semibold text-[#151923]">
                {selectedItems.length} {selectedItems.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            {selectedItems.length === 0 ? (
              <p className="text-xs text-[#596473] py-4">
                No tests or packages selected yet. Select items in Stage 1 to calculate an illustrative total.
              </p>
            ) : (
              <ul className="divide-y divide-[#DCE2E9] max-h-[260px] overflow-y-auto">
                {selectedItems.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="block font-semibold text-[#151923] truncate">
                        {item.name}
                      </span>
                      <span className="text-[#596473]">{item.fastingStatus}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono-tech font-semibold text-[#151923]">
                        {formatInr(item.illustrativePriceInr)}
                      </span>
                      {stage < 5 && (
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#596473] hover:text-[#B42318]"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t border-[#DCE2E9] pt-4 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#596473]">
                Illustrative Total
              </span>
              <span className="font-mono-tech text-2xl font-bold text-[#151923]">
                {formatInr(illustrativeTotal)}
              </span>
            </div>

            <p className="text-[11px] text-[#596473] leading-relaxed pt-2 border-t border-[#DCE2E9]">
              Pricing is illustrative only. No payment is processed on this site.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
