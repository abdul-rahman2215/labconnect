import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ArrowRight, RotateCcw } from 'lucide-react';
import { useLabContext } from '../context/LabContext';
import {
  ALL_CATALOGUE_ITEMS,
  CatalogueItem,
  formatInr,
  getCatalogueItemById,
  getTestById,
} from '../data/diagnostics';

export function ComparisonMatrix() {
  const {
    comparisonIds,
    removeFromComparison,
    clearComparison,
    addToComparison,
    addPreselectedBookingId,
  } = useLabContext();
  const navigate = useNavigate();

  const items: CatalogueItem[] = comparisonIds
    .map((id) => getCatalogueItemById(id))
    .filter((item): item is CatalogueItem => Boolean(item));

  const handleBookItem = (id: string) => {
    addPreselectedBookingId(id);
    navigate(`/book-a-test?item=${encodeURIComponent(id)}`);
  };

  if (items.length === 0) {
    return (
      <section
        id="comparison-matrix"
        aria-label="Test Comparison Matrix"
        className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-tech text-xs text-[#596473] mb-1">
              Comparison Matrix
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#151923]">
              Compare Tests or Packages Side by Side
            </h2>
            <p className="text-sm text-[#596473] mt-1 max-w-2xl">
              Select two or three tests or screening packages from the catalogue above to review differences in specimen type, preparation requirements, included components, and illustrative pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                addToComparison('cbc');
              }}
              className="px-3 py-2 text-xs font-medium border border-[#DCE2E9] bg-[#F7F9FC] text-[#151923] hover:border-[#111318]"
            >
              Add Complete Blood Count
            </button>
            <button
              type="button"
              onClick={() => {
                addToComparison('lipid-profile');
              }}
              className="px-3 py-2 text-xs font-medium border border-[#DCE2E9] bg-[#F7F9FC] text-[#151923] hover:border-[#111318]"
            >
              Add Lipid Profile
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Determine whether rows differ across selected items
  const rowDiffers = (getter: (item: CatalogueItem) => string) => {
    if (items.length < 2) return false;
    const values = items.map(getter);
    return new Set(values).size > 1;
  };

  const rows: {
    label: string;
    differs: boolean;
    render: (item: CatalogueItem) => React.ReactNode;
  }[] = [
    {
      label: 'Category & Type',
      differs: rowDiffers((i) => `${i.category}-${i.kind}`),
      render: (item) => (
        <span className="text-sm text-[#151923]">
          {item.category} ·{' '}
          <span className="text-[#596473]">
            {item.kind === 'package' ? 'Package' : 'Individual Test'}
          </span>
        </span>
      ),
    },
    {
      label: 'Included Tests',
      differs: rowDiffers((i) =>
        i.kind === 'package' ? i.includedTestIds.join(',') : i.id
      ),
      render: (item) =>
        item.kind === 'package' ? (
          <div className="text-sm text-[#151923]">
            <span className="font-mono-tech text-xs text-[#151923] font-semibold block mb-1">
              {item.includedTestIds.length} tests included
            </span>
            <span className="text-xs text-[#596473] leading-relaxed block">
              {item.includedTestIds
                .map((tid) => getTestById(tid)?.name || tid)
                .join(', ')}
            </span>
          </div>
        ) : (
          <span className="text-xs text-[#596473]">
            Single diagnostic test ({item.abbreviation || item.code})
          </span>
        ),
    },
    {
      label: 'Specimen Information',
      differs: rowDiffers((i) =>
        i.kind === 'test' ? i.specimenType : i.specimenSummary
      ),
      render: (item) => (
        <span className="text-sm text-[#151923]">
          {item.kind === 'test' ? item.specimenType : item.specimenSummary}
        </span>
      ),
    },
    {
      label: 'General Preparation',
      differs: rowDiffers((i) => i.fastingStatus),
      render: (item) => (
        <div className="space-y-1">
          <span className="block font-mono-tech text-xs font-medium text-[#151923]">
            {item.fastingStatus}
          </span>
          <span className="block text-xs text-[#596473] leading-relaxed">
            {item.preparationGuidance}
          </span>
        </div>
      ),
    },
    {
      label: 'Illustrative Price',
      differs: rowDiffers((i) => String(i.illustrativePriceInr)),
      render: (item) => (
        <span className="font-mono-tech text-base font-semibold text-[#151923]">
          {formatInr(item.illustrativePriceInr)}
        </span>
      ),
    },
    {
      label: 'Collection Options',
      differs: rowDiffers((i) => i.collectionPreferences.join(',')),
      render: (item) => (
        <span className="text-sm text-[#151923]">
          {item.collectionPreferences.join(' · ')}
        </span>
      ),
    },
  ];

  const availableToAdd = ALL_CATALOGUE_ITEMS.filter(
    (item) => !comparisonIds.includes(item.id)
  );

  return (
    <section
      id="comparison-matrix"
      aria-label="Test Comparison Matrix"
      className="border border-[#DCE2E9] bg-[#FFFFFF]"
    >
      <div className="p-6 border-b border-[#DCE2E9] flex flex-wrap items-center justify-between gap-4 bg-[#111318] text-[#FFFFFF]">
        <div>
          <p className="font-mono-tech text-xs text-[#00D4FF] mb-1">
            Interactive Comparison Matrix · {items.length} of 3 Selected
          </p>
          <h2 className="font-display text-2xl font-semibold">
            Side-by-Side Catalogue Comparison
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {items.length < 3 && (
            <div className="flex items-center gap-2">
              <label htmlFor="add-compare-select" className="sr-only">
                Add another test or package to compare
              </label>
              <select
                id="add-compare-select"
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    addToComparison(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="px-3 py-2 text-xs bg-[#1C2028] border border-[#343B45] text-[#FFFFFF] focus:border-[#00D4FF]"
              >
                <option value="">+ Add item to compare...</option>
                {availableToAdd.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({formatInr(item.illustrativePriceInr)})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={clearComparison}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#FF6B35]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear Comparison</span>
          </button>
        </div>
      </div>

      {/* Responsive Table with clear horizontal scroll on narrow screens */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#DCE2E9] bg-[#F7F9FC]">
              <th
                scope="col"
                className="w-[210px] p-4 font-mono-tech text-xs font-medium text-[#596473] align-top"
              >
                Catalogue Attribute
              </th>
              {items.map((item) => (
                <th
                  key={item.id}
                  scope="col"
                  className="p-4 align-top border-l border-[#DCE2E9]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block font-mono-tech text-[11px] text-[#596473]">
                        {item.code}
                      </span>
                      <Link
                        to={`/tests/${item.id}`}
                        className="font-display text-base font-semibold text-[#151923] hover:text-[#0088AA] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromComparison(item.id)}
                      aria-label={`Remove ${item.name} from comparison`}
                      className="p-1 text-[#596473] hover:text-[#B42318]"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#DCE2E9]">
            {rows.map((row) => (
              <tr
                key={row.label}
                className={row.differs ? 'bg-[#00D4FF]/[0.05]' : 'bg-[#FFFFFF]'}
              >
                <th
                  scope="row"
                  className="p-4 text-xs font-semibold text-[#151923] align-top"
                >
                  <span className="block">{row.label}</span>
                  {row.differs && (
                    <span className="mt-1 inline-block font-mono-tech text-[10px] text-[#007A99]">
                      Differs across selection
                    </span>
                  )}
                </th>
                {items.map((item) => (
                  <td
                    key={item.id}
                    className="p-4 align-top border-l border-[#DCE2E9]"
                  >
                    {row.render(item)}
                  </td>
                ))}
              </tr>
            ))}

            {/* Action row */}
            <tr className="bg-[#F7F9FC]">
              <th scope="row" className="p-4 text-xs font-semibold text-[#151923]">
                Actions
              </th>
              {items.map((item) => (
                <td key={item.id} className="p-4 border-l border-[#DCE2E9]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleBookItem(item.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FF6B35] text-[#111318] text-xs font-semibold hover:bg-[#FF8152] whitespace-nowrap"
                    >
                      <span>Book Selected</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <Link
                      to={`/tests/${item.id}`}
                      className="px-3 py-2 border border-[#DCE2E9] bg-[#FFFFFF] text-xs font-medium text-[#151923] hover:border-[#111318] whitespace-nowrap"
                    >
                      View Details
                    </Link>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-[#DCE2E9] bg-[#F7F9FC] text-xs text-[#596473]">
        Comparison displays descriptive catalogue metadata only and does not rank tests as medically superior or recommended for any individual.
      </div>
    </section>
  );
}
