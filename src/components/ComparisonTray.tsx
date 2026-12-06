import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowRight, GitCompare } from 'lucide-react';
import { useLabContext } from '../context/LabContext';
import { getCatalogueItemById } from '../data/diagnostics';

export function ComparisonTray() {
  const { comparisonIds, removeFromComparison, clearComparison } = useLabContext();
  const { pathname } = useLocation();

  if (comparisonIds.length === 0) return null;

  return (
    <aside
      aria-label="Test Comparison Selection Tray"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[460px] z-30 border border-[#343B45] bg-[#111318] text-[#FFFFFF] p-4 shadow-lg no-print"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#343B45]">
        <div className="flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-[#00D4FF]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[#FFFFFF]">
            Compare Selection ({comparisonIds.length}/3)
          </span>
        </div>
        <button
          type="button"
          onClick={clearComparison}
          className="text-xs text-[#E8EDF2]/75 hover:text-[#FFFFFF] underline"
        >
          Clear All
        </button>
      </div>

      <ul className="space-y-1.5 mb-3">
        {comparisonIds.map((id) => {
          const item = getCatalogueItemById(id);
          if (!item) return null;
          return (
            <li
              key={id}
              className="flex items-center justify-between gap-2 text-xs bg-[#1C2028] border border-[#343B45] px-2.5 py-1.5"
            >
              <span className="truncate font-medium text-[#FFFFFF]">{item.name}</span>
              <button
                type="button"
                onClick={() => removeFromComparison(id)}
                aria-label={`Remove ${item.name} from comparison`}
                className="text-[#E8EDF2]/70 hover:text-[#FF6B35] shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] text-[#E8EDF2]/70">
          {comparisonIds.length < 2
            ? 'Select at least 2 items to compare'
            : 'Ready for side-by-side matrix'}
        </span>
        {pathname === '/tests-packages' ? (
          <a
            href="#comparison-matrix"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#00D4FF] text-[#111318] text-xs font-semibold hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
          >
            <span>Jump to Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to="/tests-packages#comparison-matrix"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#00D4FF] text-[#111318] text-xs font-semibold hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
          >
            <span>Open Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </aside>
  );
}
