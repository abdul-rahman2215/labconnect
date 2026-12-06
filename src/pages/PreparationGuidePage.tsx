import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Printer, Search, ChevronDown, ChevronUp, ArrowRight, CheckSquare, Square } from 'lucide-react';
import { ALL_CATALOGUE_ITEMS, CatalogueItem, getCatalogueItemById } from '../data/diagnostics';
import { LAB_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';
import { KineticLabel } from '../components/KineticLabel';

interface GuideSection {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'general-prep',
    title: 'General Test Preparation',
    summary:
      'Preparation instructions depend on the specific assay, analytical method, and why your clinician requested the investigation.',
    points: [
      'Always confirm exact preparation rules directly with the collecting laboratory or your prescribing clinician.',
      'Wear loose, comfortable sleeves if a venous blood sample is planned.',
      'Bring a list of current medications, vitamins, or supplements to mention if requested during intake.',
    ],
  },
  {
    id: 'fasting',
    title: 'Understanding Fasting Requirements',
    summary:
      'There is no single fasting rule that applies to every blood test. Some markers require overnight fasting, whereas others do not.',
    points: [
      'When fasting is advised (commonly 8–12 hours for Fasting Blood Glucose or certain Lipid panels), avoid food, milk, tea, coffee, and caloric drinks.',
      'Plain, unflavored drinking water is generally permitted and helps keep veins well hydrated.',
      'Tests such as CBC, HbA1c, or TSH typically do not require fasting when ordered independently.',
    ],
  },
  {
    id: 'medications',
    title: 'Medication-Related Considerations',
    summary:
      'Do not stop or adjust any prescribed medication on your own before a laboratory test.',
    points: [
      'Ask your prescribing clinician whether morning doses (such as thyroid tablets or diabetes medications) should be taken before or after specimen collection.',
      'Inform the laboratory if you take biotin (Vitamin B7) or high-dose nutritional supplements, as certain immunoassays can be affected.',
    ],
  },
  {
    id: 'blood-collection',
    title: 'Blood Specimen Collection',
    summary:
      'Most routine laboratory panels use venous blood collected in sterile, additive-specific vacuum tubes.',
    points: [
      'Drink plain water beforehand unless specifically restricted by your clinician.',
      'Avoid intense physical exertion immediately before collection, as strenuous exercise can temporarily shift certain enzyme and creatinine values.',
      'Apply gentle pressure to the puncture site afterward and keep the bandage dry as instructed.',
    ],
  },
  {
    id: 'urine-collection',
    title: 'Urine Specimen Collection',
    summary:
      'Routine urinalysis relies on clean specimen handling to avoid external contamination.',
    points: [
      'Use only a sterile, dry, leak-proof container supplied by the laboratory.',
      'Follow clean-catch midstream technique: pass the initial small flow into the toilet, collect the middle portion, and close the lid securely.',
      'Deliver or hand over the container within the laboratory’s recommended timeframe.',
    ],
  },
  {
    id: 'hydration',
    title: 'Hydration Guidance',
    summary:
      'Appropriate plain-water hydration supports both comfort during venipuncture and accurate renal filtration context.',
    points: [
      'Unless a clinician has placed you on a medical fluid restriction, drinking plain water prior to blood collection is generally helpful.',
      'Avoid sugary beverages, energy drinks, or caffeinated coffee during a fasting window.',
    ],
  },
  {
    id: 'children',
    title: 'Preparing Children for Specimen Collection',
    summary:
      'Calm, honest communication helps reduce anxiety for pediatric patients prior to specimen collection.',
    points: [
      'Explain briefly and calmly what will happen using age-appropriate language.',
      'Confirm pediatric fasting lengths directly with the child’s pediatrician, as fasting intervals for children may be shorter than for adults.',
      'Bring a familiar comfort item or ask the collection center about seated support.',
    ],
  },
  {
    id: 'home-prep',
    title: 'Preparing for Home Collection',
    summary:
      'A clean, well-lit surface helps a visiting phlebotomist organize sterile tubes safely.',
    points: [
      'Choose a quiet, well-lit chair or table area with easy seating.',
      'Have a glass of plain water nearby and keep any sterile urine containers ready if applicable.',
      'Confirm your preferred morning or daytime window in advance with the chosen laboratory provider.',
    ],
  },
  {
    id: 'questions',
    title: 'Questions to Discuss with the Laboratory',
    summary:
      'Before your visit, clarify any practical logistics directly with the laboratory desk or your clinician.',
    points: [
      'Does my specific combination of tests require fasting, and for how many hours?',
      'Are there specific morning time windows preferred for hormones or iron studies?',
      'Which authorized channel should I use to access my completed report?',
    ],
  },
];

const PREP_FAQS = [
  {
    q: 'Can I drink black coffee or unsweetened tea while fasting?',
    a: 'Generally no. Coffee, tea, and flavored beverages can stimulate digestive and metabolic responses. Only plain water is typically permitted during a fasting window unless your laboratory advises otherwise.',
  },
  {
    q: 'What if I accidentally ate before a fasting test?',
    a: 'Let the collector or laboratory know before blood is drawn. Rescheduling a fasting test is usually preferable to recording a non-fasting value under a fasting label.',
  },
  {
    q: 'Does LabConnect store my preparation checklist selections?',
    a: 'No. Checklist toggles on this page exist purely in temporary browser memory for your convenience while reading or printing.',
  },
];

export function PreparationGuidePage() {
  const [finderQuery, setFinderQuery] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string>('fbg');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Preparation Guide — LabConnect Diagnostics';
  }, []);

  const selectedItem: CatalogueItem | undefined = getCatalogueItemById(selectedItemId);

  const matchingItems = ALL_CATALOGUE_ITEMS.filter((item) => {
    const q = finderQuery.trim().toLowerCase();
    if (!q) return true;
    const matchAbbr =
      item.kind === 'test' && item.abbreviation
        ? item.abbreviation.toLowerCase().includes(q)
        : false;
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      matchAbbr
    );
  });

  const toggleStep = (stepKey: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }));
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111318] text-[#FFFFFF] border-b border-[#343B45] no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#00D4FF] mb-3">
                <KineticLabel text="PREP-GUIDE" />
                <span aria-hidden="true">·</span>
                <span>Patient Preparation Center</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                Test Preparation Guide
              </h1>
              <p className="text-sm sm:text-base text-[#E8EDF2]/80 max-w-2xl leading-relaxed">
                Clear, medically responsible guidance on fasting, hydration, specimen collection, and medication questions. Always verify exact preparation instructions with your laboratory or prescribing clinician.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#343B45] bg-[#1C2028] text-xs font-semibold text-[#FFFFFF] hover:border-[#00D4FF]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Preparation Information</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Functional Preparation Finder */}
      <section className="bg-[#FFFFFF] border-b border-[#DCE2E9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
          <div className="mb-8">
            <p className="font-mono-tech text-xs text-[#596473] mb-1">
              Preparation Finder
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151923]">
              Look up preparation details by test or package
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Search & Selector List */}
            <div className="lg:col-span-5 border border-[#DCE2E9] bg-[#F7F9FC] p-5 space-y-4 no-print">
              <div className="relative">
                <label htmlFor="prep-finder-search" className="sr-only">
                  Search tests or packages for preparation details
                </label>
                <Search
                  className="w-4 h-4 text-[#596473] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="prep-finder-search"
                  type="search"
                  value={finderQuery}
                  onChange={(e) => setFinderQuery(e.target.value)}
                  placeholder="Filter tests (e.g., Fasting Glucose, Lipid, TSH)..."
                  className="w-full pl-9 pr-3 py-2.5 bg-[#FFFFFF] border border-[#DCE2E9] text-sm text-[#151923] focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div
                role="listbox"
                aria-label="Catalogue tests and packages"
                className="max-h-[340px] overflow-y-auto border border-[#DCE2E9] bg-[#FFFFFF] divide-y divide-[#DCE2E9]"
              >
                {matchingItems.length === 0 ? (
                  <p className="p-4 text-xs text-[#596473]">
                    No tests matched "{finderQuery}".
                  </p>
                ) : (
                  matchingItems.map((item) => {
                    const active = item.id === selectedItemId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setSelectedItemId(item.id)}
                        className={`w-full px-4 py-3 text-left transition-colors ${
                          active
                            ? 'bg-[#111318] text-[#FFFFFF]'
                            : 'hover:bg-[#F7F9FC] text-[#151923]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{item.name}</span>
                          <span
                            className={`font-mono-tech text-[11px] ${
                              active ? 'text-[#00D4FF]' : 'text-[#596473]'
                            }`}
                          >
                            {item.code}
                          </span>
                        </div>
                        <span
                          className={`block text-xs mt-0.5 ${
                            active ? 'text-[#E8EDF2]/75' : 'text-[#596473]'
                          }`}
                        >
                          {item.fastingStatus}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Selected Test Preparation Card & Interactive Checklist */}
            <div className="lg:col-span-7 border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
              {selectedItem ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE2E9] pb-4">
                    <div>
                      <span className="font-mono-tech text-xs text-[#596473]">
                        {selectedItem.code} · {selectedItem.category}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#151923] mt-1">
                        {selectedItem.name}
                      </h3>
                    </div>
                    <Link
                      to={`/tests/${selectedItem.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#DCE2E9] text-xs font-semibold text-[#151923] hover:border-[#111318] no-print"
                    >
                      <span>Test Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F9FC] border border-[#DCE2E9] p-4 text-xs">
                    <div>
                      <span className="block font-mono-tech text-[#596473] mb-1">
                        Fasting Guidance
                      </span>
                      <span className="font-semibold text-[#151923]">
                        {selectedItem.fastingStatus}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono-tech text-[#596473] mb-1">
                        Specimen Type
                      </span>
                      <span className="font-semibold text-[#151923]">
                        {selectedItem.kind === 'test'
                          ? selectedItem.specimenType
                          : selectedItem.specimenSummary}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-semibold text-[#151923] mb-2">
                      General Preparation Overview
                    </h4>
                    <p className="text-sm sm:text-base text-[#151923] leading-relaxed">
                      {selectedItem.preparationGuidance}
                    </p>
                  </div>

                  {/* Interactive Preparation Checklist */}
                  <div>
                    <h4 className="font-mono-tech text-xs text-[#596473] mb-3">
                      Interactive Preparation Checklist (Browser Session Only)
                    </h4>
                    <ul className="space-y-2">
                      {selectedItem.preparationChecklist.map((step, i) => {
                        const key = `${selectedItem.id}-${i}`;
                        const checked = Boolean(checkedSteps[key]);
                        return (
                          <li key={key}>
                            <button
                              type="button"
                              onClick={() => toggleStep(key)}
                              aria-pressed={checked}
                              className={`w-full text-left flex items-start gap-3 p-3.5 border transition-colors ${
                                checked
                                  ? 'bg-[#237A57]/[0.08] border-[#237A57]'
                                  : 'bg-[#F7F9FC] border-[#DCE2E9] hover:border-[#111318]'
                              }`}
                            >
                              {checked ? (
                                <CheckSquare
                                  className="w-4 h-4 text-[#237A57] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Square
                                  className="w-4 h-4 text-[#596473] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={`text-sm ${
                                  checked ? 'line-through text-[#596473]' : 'text-[#151923]'
                                }`}
                              >
                                {step}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <p className="text-xs text-[#596473] pt-2 border-t border-[#DCE2E9] leading-relaxed">
                    Important: Preparation requirements vary by laboratory methodology and individual health context. Never alter prescribed medications without consulting your clinician.
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Preparation Reference Sections */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-[#151923] mb-3">
              Topic-by-Topic Preparation Guidance
            </h2>
            <p className="text-base text-[#596473] leading-relaxed">
              Read essential pre-collection considerations covering fasting, hydration, pediatric preparation, blood draws, and sterile urine collection.
            </p>
          </div>
          <div className="lg:col-span-5 no-print">
            <SafeImage
              src={LAB_IMAGES.specimenKit.src}
              alt={LAB_IMAGES.specimenKit.alt}
              aspectClassName="aspect-[16/9]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_SECTIONS.map((sec, idx) => (
            <article
              key={sec.id}
              className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="block font-mono-tech text-xs text-[#596473] mb-2">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#151923] mb-2">
                  {sec.title}
                </h3>
                <p className="text-sm text-[#596473] leading-relaxed mb-4">
                  {sec.summary}
                </p>
              </div>
              <ul className="space-y-2 border-t border-[#DCE2E9] pt-4 text-xs text-[#151923] leading-relaxed">
                {sec.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tech text-[#007A99]" aria-hidden="true">
                      —
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Expandable FAQs */}
        <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-[#151923] mb-4">
            Preparation Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#DCE2E9] border-t border-b border-[#DCE2E9]">
            {PREP_FAQS.map((item, idx) => {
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
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#596473] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-[#596473] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
