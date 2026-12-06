import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLabContext } from '../context/LabContext';

interface JourneyStage {
  id: string;
  index: string;
  title: string;
  summary: string;
  guidance: string;
  actionLabel: string;
  actionTo: string;
  nodeX: number;
  nodeY: number;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'select-test',
    index: '01',
    title: 'Select a test',
    summary:
      'Review individual laboratory tests or illustrative screening panels alongside their general purpose and specimen type.',
    guidance:
      'Search by test name, common abbreviation, or clinical category, and compare up to three catalogue entries side by side.',
    actionLabel: 'Browse Tests & Packages',
    actionTo: '/tests-packages',
    nodeX: 80,
    nodeY: 90,
  },
  {
    id: 'preparation',
    index: '02',
    title: 'Understand preparation requirements',
    summary:
      'Check general fasting considerations, hydration notes, and medication questions before your scheduled collection.',
    guidance:
      'Preparation requirements differ by assay and clinical context; always confirm exact instructions with the laboratory or your prescribing clinician.',
    actionLabel: 'Open Preparation Guide',
    actionTo: '/preparation-guide',
    nodeX: 255,
    nodeY: 45,
  },
  {
    id: 'collection-pref',
    index: '03',
    title: 'Choose a collection preference',
    summary:
      'Decide between preparing a home sample collection request or visiting an illustrative sample collection location.',
    guidance:
      'Compare specimen handling considerations and review general locality and accessibility details prior to preparation.',
    actionLabel: 'Explore Home Collection',
    actionTo: '/home-collection',
    nodeX: 430,
    nodeY: 115,
  },
  {
    id: 'prepare-request',
    index: '04',
    title: 'Prepare a request',
    summary:
      'Organize your selected tests, preferred date window, and contact details in a structured local review summary.',
    guidance:
      'All request preparation on LabConnect stays strictly in your browser for review—no data is transmitted externally or booked automatically.',
    actionLabel: 'Prepare Test Request',
    actionTo: '/book-a-test',
    nodeX: 605,
    nodeY: 50,
  },
  {
    id: 'report-guidance',
    index: '05',
    title: 'Understand report-access guidance',
    summary:
      'Learn how laboratory reports are structured, why reference intervals differ, and how authorized issuing channels work.',
    guidance:
      'Explore an educational report anatomy diagram and review privacy-conscious guidance for obtaining and interpreting reports with a clinician.',
    actionLabel: 'Visit Reports Help',
    actionTo: '/reports-help',
    nodeX: 780,
    nodeY: 95,
  },
];

export function DiagnosticSignalNetwork() {
  const { prefersReducedMotion, motionPaused } = useLabContext();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [pulseKey, setPulseKey] = useState<number>(0);

  const activeStage = JOURNEY_STAGES[selectedIndex];

  useEffect(() => {
    setPulseKey((k) => k + 1);
  }, [selectedIndex]);

  const polylinePoints = JOURNEY_STAGES.map((s) => `${s.nodeX},${s.nodeY}`).join(' ');
  const activePoints = JOURNEY_STAGES.slice(0, selectedIndex + 1)
    .map((s) => `${s.nodeX},${s.nodeY}`)
    .join(' ');

  return (
    <div className="border border-[#343B45] bg-[#161920] text-[#FFFFFF]">
      {/* SVG Signal Network Canvas */}
      <div className="p-5 sm:p-8 border-b border-[#343B45]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="font-mono-tech text-xs text-[#00D4FF]">
            Educational Diagnostic Pathway · 5 Stages
          </p>
          <p className="text-xs text-[#E8EDF2]/70">
            Select any stage node to inspect its pathway and guidance
          </p>
        </div>

        <div className="w-full overflow-x-auto pb-2">
          <svg
            viewBox="0 0 860 165"
            className="w-full min-w-[600px] h-auto"
            role="img"
            aria-label="Diagnostic journey signal network connecting five stages from test selection to report guidance"
          >
            {/* Subtle horizontal reference lines */}
            <line x1="20" y1="45" x2="840" y2="45" stroke="#343B45" strokeDasharray="3 5" strokeWidth="1" />
            <line x1="20" y1="115" x2="840" y2="115" stroke="#343B45" strokeDasharray="3 5" strokeWidth="1" />

            {/* Base unhighlighted geometric pathway */}
            <polyline
              fill="none"
              stroke="#343B45"
              strokeWidth="2"
              points={polylinePoints}
            />

            {/* Highlighted pathway up to active stage */}
            {selectedIndex > 0 && (
              <polyline
                key={pulseKey}
                fill="none"
                stroke="#00D4FF"
                strokeWidth="2.2"
                points={activePoints}
                strokeDasharray={prefersReducedMotion || motionPaused ? undefined : '900'}
                strokeDashoffset={prefersReducedMotion || motionPaused ? undefined : '0'}
                style={
                  prefersReducedMotion || motionPaused
                    ? undefined
                    : {
                        animation: 'labconnectPathDraw 600ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
                      }
                }
              />
            )}

            {/* Stage Nodes */}
            {JOURNEY_STAGES.map((stage, idx) => {
              const isSelected = idx === selectedIndex;
              const isReached = idx <= selectedIndex;
              return (
                <g
                  key={stage.id}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Stage ${stage.index}: ${stage.title}`}
                  aria-pressed={isSelected}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Outer focus ring */}
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r={isSelected ? 19 : 14}
                    fill="#111318"
                    stroke={isSelected ? '#FF6B35' : isReached ? '#00D4FF' : '#343B45'}
                    strokeWidth={isSelected ? '2' : '1.5'}
                  />
                  {/* Inner core node */}
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? '#FF6B35' : isReached ? '#00D4FF' : '#596473'}
                  />
                  {/* Stage number */}
                  <text
                    x={stage.nodeX}
                    y={stage.nodeY + 34}
                    textAnchor="middle"
                    fill={isSelected ? '#FFFFFF' : '#E8EDF2'}
                    fontSize="11"
                    fontFamily="Geist Mono, monospace"
                    fontWeight={isSelected ? '600' : '400'}
                  >
                    {stage.index}. {stage.title.split(' ').slice(0, 2).join(' ')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible Stage Pill-Free Button Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-4">
          {JOURNEY_STAGES.map((stage, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-current={active ? 'step' : undefined}
                className={`text-left px-3 py-2.5 border transition-colors duration-150 ${
                  active
                    ? 'border-[#FF6B35] bg-[#1C2028] text-[#FFFFFF]'
                    : 'border-[#343B45] bg-[#111318] text-[#E8EDF2]/80 hover:border-[#00D4FF]/60'
                }`}
              >
                <span className="block font-mono-tech text-[11px] text-[#00D4FF]">
                  Stage {stage.index}
                </span>
                <span className="block text-xs font-medium mt-0.5 truncate">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Information Panel */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#1C2028]">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 text-xs font-mono-tech text-[#00D4FF] mb-2">
            <span>Stage {activeStage.index} of 05</span>
            <span aria-hidden="true">·</span>
            <span>Educational Navigation Guide</span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-[#FFFFFF] mb-2">
            {activeStage.title}
          </h3>
          <p className="text-sm sm:text-base text-[#E8EDF2] leading-relaxed mb-2">
            {activeStage.summary}
          </p>
          <p className="text-sm text-[#E8EDF2]/75 leading-relaxed">
            {activeStage.guidance}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
          <Link
            to={activeStage.actionTo}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FF6B35] text-[#111318] text-sm font-semibold hover:bg-[#FF8152] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{activeStage.actionLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <p className="text-[11px] text-[#E8EDF2]/65 text-left lg:text-right">
            Illustrative educational guide; does not represent live specimen tracking.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes labconnectPathDraw {
          from { stroke-dashoffset: 900; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
