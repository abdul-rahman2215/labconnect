import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle, Edit3, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  ALL_CATALOGUE_ITEMS,
  formatInr,
  getCatalogueItemById,
} from '../data/diagnostics';
import { LAB_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';
import { LocationDirectory } from '../components/LocationDirectory';
import { useLabContext } from '../context/LabContext';
import { KineticLabel } from '../components/KineticLabel';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface HomeCollectionFormData {
  fullName: string;
  phone: string;
  email: string;
  selectedItemId: string;
  city: string;
  locality: string;
  postalCode: string;
  preferredDate: string;
  preferredPeriod: string;
  logisticalNote: string;
  privacyAccepted: boolean;
}

export function HomeCollectionPage() {
  const [searchParams] = useSearchParams();
  const { preselectedHomeCollectionId } = useLabContext();

  const initialItem =
    searchParams.get('item') || preselectedHomeCollectionId || 'cbc';

  const [form, setForm] = useState<HomeCollectionFormData>({
    fullName: '',
    phone: '',
    email: '',
    selectedItemId: getCatalogueItemById(initialItem) ? initialItem : 'cbc',
    city: '',
    locality: '',
    postalCode: '',
    preferredDate: '',
    preferredPeriod: 'Morning (07:00–10:00)',
    logisticalNote: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof HomeCollectionFormData, string>>>({});
  const [stage, setStage] = useState<'form' | 'review' | 'confirmed'>('form');

  useEffect(() => {
    document.title = 'Home Collection — LabConnect Diagnostics';
  }, []);

  const today = getTodayIso();

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof HomeCollectionFormData, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanPhone = form.phone.replace(/[\s\-+()]/g, '');
    if (!/^[0-9]{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number (digits only or with country code).';
    }

    if (form.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Enter a valid email address or leave this field blank.';
      }
    }

    if (!form.selectedItemId) {
      nextErrors.selectedItemId = 'Select a test or package.';
    }

    if (!form.city.trim()) {
      nextErrors.city = 'Enter your city.';
    }

    if (!form.locality.trim()) {
      nextErrors.locality = 'Enter a general locality or neighborhood (avoid detailed street addresses).';
    }

    if (!/^[1-9][0-9]{5}$/.test(form.postalCode.trim())) {
      nextErrors.postalCode = 'Enter a valid 6-digit Indian postal code (e.g., 560038).';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Select a preferred collection date.';
    } else if (form.preferredDate < today) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    if (!form.preferredPeriod) {
      nextErrors.preferredPeriod = 'Select a preferred collection period.';
    }

    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted = 'Please acknowledge the local-only privacy notice before continuing.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStage('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      selectedItemId: 'cbc',
      city: '',
      locality: '',
      postalCode: '',
      preferredDate: '',
      preferredPeriod: 'Morning (07:00–10:00)',
      logisticalNote: '',
      privacyAccepted: false,
    });
    setErrors({});
    setStage('form');
  };

  const selectedCatalogueItem = getCatalogueItemById(form.selectedItemId);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
            <KineticLabel text="HOME-COL" />
            <span aria-hidden="true">·</span>
            <span>Home Sample Collection Request</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Home Collection Request
          </h1>
          <p className="text-sm sm:text-base text-[#E8EDF2]/80 max-w-2xl leading-relaxed">
            Understand what home specimen collection generally involves and prepare a structured request locally in your browser. Form validation checks postal code formatting only and does not claim verified collector availability.
          </p>
        </div>
      </section>

      {/* Visual Process Diagram */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs text-[#596473] mb-2">
                Process Diagram
              </p>
              <h2 className="font-display text-2xl font-bold text-[#151923] mb-4">
                General Home Collection Steps
              </h2>
              <svg
                viewBox="0 0 680 130"
                className="w-full h-auto border border-[#DCE2E9] bg-[#F7F9FC]"
                role="img"
                aria-label="Four-step diagram showing Preparation, Collector Arrival, Sealed Labeling, and Laboratory Transport"
              >
                <line x1="65" y1="52" x2="615" y2="52" stroke="#DCE2E9" strokeWidth="2" />
                {[
                  { x: 85, num: '01', title: 'Preparation' },
                  { x: 255, num: '02', title: 'Visit & Draw' },
                  { x: 425, num: '03', title: 'Label & Seal' },
                  { x: 595, num: '04', title: 'Transport' },
                ].map((step) => (
                  <g key={step.num}>
                    <circle cx={step.x} cy="52" r="16" fill="#111318" stroke="#00D4FF" strokeWidth="2" />
                    <text x={step.x} y="56" textAnchor="middle" fontSize="11" fontFamily="Geist Mono, monospace" fill="#FFFFFF">
                      {step.num}
                    </text>
                    <text x={step.x} y="92" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Sans, sans-serif" fontWeight="600" fill="#151923">
                      {step.title}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={LAB_IMAGES.specimenKit.src}
                alt={LAB_IMAGES.specimenKit.alt}
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Request Form + Guidance */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Form / Review / Confirmation */}
          <div className="lg:col-span-8">
            {stage === 'confirmed' ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#237A57] bg-[#FFFFFF] p-8 space-y-6"
              >
                <div className="flex items-center gap-3 text-[#237A57]">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-wide">
                    Request Details Prepared Locally
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151923]">
                  Your home collection request details have been prepared. No collection has been scheduled, and no information has been transmitted.
                </h2>

                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">Selected Test / Package</span>
                    <span className="font-semibold text-[#151923]">{selectedCatalogueItem?.name}</span>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">Preferred Window</span>
                    <span className="font-semibold text-[#151923]">
                      {form.preferredDate} · {form.preferredPeriod}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">General Locality</span>
                    <span className="font-semibold text-[#151923]">
                      {form.locality}, {form.city} ({form.postalCode})
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-xs text-[#596473]">Contact Name</span>
                    <span className="font-semibold text-[#151923]">{form.fullName}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/tests-packages"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#111318] text-[#FFFFFF] text-sm font-semibold"
                  >
                    <span>Return to Catalogue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#DCE2E9] bg-[#FFFFFF] text-sm font-medium text-[#151923] hover:border-[#111318]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare Another Request</span>
                  </button>
                </div>
              </div>
            ) : stage === 'review' ? (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE2E9] pb-4">
                  <div>
                    <span className="font-mono-tech text-xs text-[#596473]">Review Summary</span>
                    <h2 className="font-display text-2xl font-bold text-[#151923]">
                      Review Home Collection Details
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStage('form')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#DCE2E9] text-xs font-semibold text-[#151923] hover:border-[#111318]"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                    <dt className="font-mono-tech text-xs text-[#596473]">Full Name</dt>
                    <dd className="font-semibold text-[#151923] mt-1">{form.fullName}</dd>
                  </div>
                  <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                    <dt className="font-mono-tech text-xs text-[#596473]">Phone &amp; Email</dt>
                    <dd className="font-semibold text-[#151923] mt-1">
                      {form.phone}
                      {form.email ? ` · ${form.email}` : ''}
                    </dd>
                  </div>
                  <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                    <dt className="font-mono-tech text-xs text-[#596473]">Selected Test / Package</dt>
                    <dd className="font-semibold text-[#151923] mt-1">
                      {selectedCatalogueItem?.name}{' '}
                      {selectedCatalogueItem
                        ? `(${formatInr(selectedCatalogueItem.illustrativePriceInr)})`
                        : ''}
                    </dd>
                  </div>
                  <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                    <dt className="font-mono-tech text-xs text-[#596473]">City, Locality &amp; Postal Code</dt>
                    <dd className="font-semibold text-[#151923] mt-1">
                      {form.locality}, {form.city} — {form.postalCode}
                    </dd>
                  </div>
                  <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                    <dt className="font-mono-tech text-xs text-[#596473]">Preferred Date &amp; Period</dt>
                    <dd className="font-semibold text-[#151923] mt-1">
                      {form.preferredDate} · {form.preferredPeriod}
                    </dd>
                  </div>
                  {form.logisticalNote.trim() && (
                    <div className="p-4 bg-[#F7F9FC] border border-[#DCE2E9]">
                      <dt className="font-mono-tech text-xs text-[#596473]">Logistical Note</dt>
                      <dd className="text-[#151923] mt-1">{form.logisticalNote}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE2E9]">
                  <button
                    type="button"
                    onClick={() => setStage('form')}
                    className="px-4 py-3 border border-[#DCE2E9] text-sm font-medium text-[#151923]"
                  >
                    Back to Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('confirmed')}
                    className="px-6 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
                  >
                    Confirm Local Request Summary
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleReviewSubmit}
                className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6"
              >
                <div className="border-b border-[#DCE2E9] pb-4">
                  <span className="font-mono-tech text-xs text-[#596473]">
                    Local Request Preparation Form
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#151923] mt-1">
                    Enter Collection Preferences
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="hc-name" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Full Name <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="hc-phone" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Phone Number <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email (optional) */}
                  <div>
                    <label htmlFor="hc-email" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="hc-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Selected Test or Package */}
                  <div>
                    <label htmlFor="hc-item" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Selected Test or Package <span className="text-[#B42318]">*</span>
                    </label>
                    <select
                      id="hc-item"
                      value={form.selectedItemId}
                      onChange={(e) => setForm({ ...form, selectedItemId: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {ALL_CATALOGUE_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} ({formatInr(item.illustrativePriceInr)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label htmlFor="hc-city" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      City <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="e.g., Bengaluru"
                      aria-invalid={Boolean(errors.city)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{errors.city}</p>
                    )}
                  </div>

                  {/* General Locality */}
                  <div>
                    <label htmlFor="hc-locality" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      General Locality <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-locality"
                      type="text"
                      value={form.locality}
                      onChange={(e) => setForm({ ...form, locality: e.target.value })}
                      placeholder="Neighborhood or sector only (no street address)"
                      aria-invalid={Boolean(errors.locality)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.locality && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{errors.locality}</p>
                    )}
                  </div>

                  {/* 6-digit Indian Postal Code */}
                  <div>
                    <label htmlFor="hc-postal" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      6-Digit Postal Code <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-postal"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      placeholder="e.g., 560038"
                      aria-invalid={Boolean(errors.postalCode)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] font-mono-tech text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    <span className="block text-[11px] text-[#596473] mt-1">
                      Validates 6-digit format only; does not verify service coverage.
                    </span>
                    {errors.postalCode && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{errors.postalCode}</p>
                    )}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label htmlFor="hc-date" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Preferred Collection Date <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="hc-date"
                      type="date"
                      min={today}
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] font-mono-tech text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1 text-xs text-[#B42318]">{errors.preferredDate}</p>
                    )}
                  </div>

                  {/* Preferred Period */}
                  <div className="sm:col-span-2">
                    <label htmlFor="hc-period" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Preferred Collection Period <span className="text-[#B42318]">*</span>
                    </label>
                    <select
                      id="hc-period"
                      value={form.preferredPeriod}
                      onChange={(e) => setForm({ ...form, preferredPeriod: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      <option value="Morning (07:00–10:00)">Morning (07:00–10:00) — Illustrative</option>
                      <option value="Midday (10:00–13:00)">Midday (10:00–13:00) — Illustrative</option>
                      <option value="Afternoon (14:00–17:00)">Afternoon (14:00–17:00) — Illustrative</option>
                    </select>
                  </div>

                  {/* Optional non-medical logistical note */}
                  <div className="sm:col-span-2">
                    <label htmlFor="hc-note" className="block text-xs font-semibold text-[#151923] mb-1.5">
                      Optional Non-Medical Logistical Note
                    </label>
                    <textarea
                      id="hc-note"
                      rows={3}
                      maxLength={250}
                      value={form.logisticalNote}
                      onChange={(e) => setForm({ ...form, logisticalNote: e.target.value })}
                      placeholder="General timing or gate-access note only. Do not enter symptoms, prescriptions, or personal health details."
                      className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Privacy Acknowledgment */}
                <div className="border border-[#DCE2E9] bg-[#F7F9FC] p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacyAccepted}
                      onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
                      className="mt-1 accent-[#111318]"
                    />
                    <span className="text-xs text-[#151923] leading-relaxed">
                      I understand this form prepares request details locally in my browser for review only. No personal details are transmitted, no live collector slot is reserved, and I should not enter sensitive residential addresses or medical records.
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <p role="alert" className="mt-2 text-xs text-[#B42318]">
                      {errors.privacyAccepted}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 border border-[#DCE2E9] text-xs font-medium text-[#596473] hover:text-[#151923]"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152]"
                  >
                    <span>Review Request Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Selected Test Context & Limitations */}
          <aside className="lg:col-span-4 space-y-6">
            {selectedCatalogueItem && (
              <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 space-y-3">
                <span className="font-mono-tech text-xs text-[#596473]">
                  Selected Item Overview
                </span>
                <h3 className="font-display text-lg font-bold text-[#151923]">
                  {selectedCatalogueItem.name}
                </h3>
                <p className="font-mono-tech text-base font-bold text-[#151923]">
                  {formatInr(selectedCatalogueItem.illustrativePriceInr)}{' '}
                  <span className="text-xs font-normal text-[#596473]">(Illustrative)</span>
                </p>
                <p className="text-xs text-[#596473] leading-relaxed">
                  <strong className="text-[#151923]">Preparation:</strong>{' '}
                  {selectedCatalogueItem.preparationGuidance}
                </p>
                <Link
                  to={`/tests/${selectedCatalogueItem.id}`}
                  className="inline-block text-xs font-semibold text-[#007A99] hover:underline pt-1"
                >
                  View Full Test Details →
                </Link>
              </div>
            )}

            <div className="border border-[#343B45] bg-[#1C2028] text-[#FFFFFF] p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Request Limitations</span>
              </div>
              <h3 className="font-display text-lg font-semibold">
                Local-only request preparation
              </h3>
              <p className="text-xs text-[#E8EDF2]/80 leading-relaxed">
                LabConnect does not dispatch phlebotomists, confirm serviceability by PIN code, or store personal records. Use the reviewed summary when contacting an authorized diagnostic provider.
              </p>
            </div>
          </aside>
        </div>

        {/* Illustrative Collection Centers Reference */}
        <div className="mt-16 pt-12 border-t border-[#DCE2E9]">
          <h2 className="font-display text-2xl font-bold text-[#151923] mb-2">
            Illustrative Sample Collection Areas &amp; Centers
          </h2>
          <p className="text-sm text-[#596473] mb-6">
            Explore fictional center localities as an alternative to home sample collection.
          </p>
          <LocationDirectory compact />
        </div>
      </section>
    </div>
  );
}
