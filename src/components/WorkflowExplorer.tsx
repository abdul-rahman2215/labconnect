import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface WorkflowStage {
  index: string;
  title: string;
  subtitle: string;
  explanation: string;
  keyConsideration: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    index: '01',
    title: 'Collection',
    subtitle: 'Pre-analytical specimen acquisition',
    explanation:
      'A trained phlebotomist or collector gathers blood, urine, or other requested biological specimens using additive-specific sterile containers.',
    keyConsideration:
      'Tube cap colors correspond to specific anticoagulants or clot activators matched to the test methodology.',
  },
  {
    index: '02',
    title: 'Identification',
    subtitle: 'Barcoded labeling & chain verification',
    explanation:
      'Each container is labeled immediately with unique specimen identifiers linking the sample to the requisition details before transport.',
    keyConsideration:
      'Accurate verification at collection prevents sample mismatch and supports reliable laboratory documentation.',
  },
  {
    index: '03',
    title: 'Processing',
    subtitle: 'Centrifugation & aliquot preparation',
    explanation:
      'Depending on the test, specimens may remain as whole blood or undergo temperature-controlled centrifugation to separate serum or plasma.',
    keyConsideration:
      'Pre-analytical stability times and storage temperatures vary across analytes and laboratory protocols.',
  },
  {
    index: '04',
    title: 'Analysis',
    subtitle: 'Calibrated instrumental measurement',
    explanation:
      'Automated analyzers or optical microscopy stations measure target analytes, cellular counts, or enzymatic reactions against calibrated quality controls.',
    keyConsideration:
      'Instrument methodology and calibration standards influence why reference intervals are specific to each laboratory.',
  },
  {
    index: '05',
    title: 'Professional review',
    subtitle: 'Technical validation & clinical authorization',
    explanation:
      'Qualified laboratory technologists and pathologists review analytical data, internal control flags, and specimen integrity prior to releasing a report.',
    keyConsideration:
      'Final clinical interpretation should always be performed by a licensed physician alongside your medical history.',
  },
];

function StageDiagram({ stageIndex }: { stageIndex: number }) {
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto bg-[#F7F9FC] border border-[#DCE2E9]"
      role="img"
      aria-label={`Scientific schematic diagram for stage ${WORKFLOW_STAGES[stageIndex].index}: ${WORKFLOW_STAGES[stageIndex].title}`}
    >
      {/* Subtle coordinate background */}
      <line x1="20" y1="185" x2="340" y2="185" stroke="#DCE2E9" strokeWidth="1" />
      <line x1="20" y1="35" x2="340" y2="35" stroke="#DCE2E9" strokeWidth="1" strokeDasharray="3 4" />

      {stageIndex === 0 && (
        <g>
          {/* Three color-coded collection tubes */}
          {[
            { x: 95, cap: '#FF6B35', label: 'EDTA' },
            { x: 170, cap: '#00D4FF', label: 'SERUM' },
            { x: 245, cap: '#596473', label: 'FLUORIDE' },
          ].map((tube) => (
            <g key={tube.label}>
              <rect x={tube.x - 16} y="62" width="32" height="98" rx="3" fill="#FFFFFF" stroke="#151923" strokeWidth="1.5" />
              <rect x={tube.x - 18} y="48" width="36" height="16" rx="2" fill={tube.cap} stroke="#151923" strokeWidth="1.2" />
              <rect x={tube.x - 12} y="108" width="24" height="46" fill="#E8EDF2" />
              <text x={tube.x} y="176" textAnchor="middle" fontSize="10" fontFamily="Geist Mono, monospace" fill="#596473">
                {tube.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {stageIndex === 1 && (
        <g>
          {/* Specimen tube with optical barcode reticle */}
          <rect x="145" y="45" width="70" height="125" rx="4" fill="#FFFFFF" stroke="#151923" strokeWidth="1.6" />
          <rect x="142" y="36" width="76" height="16" rx="2" fill="#111318" />
          <rect x="155" y="72" width="50" height="72" fill="#F7F9FC" stroke="#DCE2E9" />
          {[0, 6, 10, 16, 21, 25, 31, 36, 40].map((dx, i) => (
            <line
              key={i}
              x1={160 + dx}
              y1="82"
              x2={160 + dx}
              y2="122"
              stroke="#151923"
              strokeWidth={i % 2 === 0 ? '2' : '1'}
            />
          ))}
          {/* Optical scan verification line */}
          <line x1="115" y1="102" x2="245" y2="102" stroke="#00D4FF" strokeWidth="2" />
          <circle cx="115" cy="102" r="3.5" fill="#00D4FF" />
          <circle cx="245" cy="102" r="3.5" fill="#00D4FF" />
        </g>
      )}

      {stageIndex === 2 && (
        <g>
          {/* Separated sample cross-section: Plasma/Serum, Buffy Coat, Erythrocytes */}
          <rect x="78" y="48" width="54" height="122" rx="4" fill="#FFFFFF" stroke="#151923" strokeWidth="1.6" />
          <rect x="81" y="72" width="48" height="42" fill="#00D4FF" fillOpacity="0.22" />
          <rect x="81" y="114" width="48" height="6" fill="#E8EDF2" />
          <rect x="81" y="120" width="48" height="47" fill="#FF6B35" fillOpacity="0.45" />

          {/* Callout lines */}
          <line x1="136" y1="92" x2="200" y2="92" stroke="#151923" strokeWidth="1.2" />
          <text x="206" y="96" fontSize="11" fontFamily="IBM Plex Sans, sans-serif" fill="#151923">
            Serum / Plasma layer
          </text>
          <line x1="136" y1="117" x2="200" y2="117" stroke="#596473" strokeWidth="1.2" />
          <text x="206" y="121" fontSize="11" fontFamily="IBM Plex Sans, sans-serif" fill="#596473">
            Buffy interface
          </text>
          <line x1="136" y1="144" x2="200" y2="144" stroke="#151923" strokeWidth="1.2" />
          <text x="206" y="148" fontSize="11" fontFamily="IBM Plex Sans, sans-serif" fill="#151923">
            Cellular sediment
          </text>
        </g>
      )}

      {stageIndex === 3 && (
        <g>
          {/* Analytical optical cuvette & absorbance wavelength curve */}
          <rect x="52" y="68" width="46" height="82" fill="#FFFFFF" stroke="#151923" strokeWidth="1.5" />
          <rect x="56" y="92" width="38" height="54" fill="#00D4FF" fillOpacity="0.25" />
          <line x1="28" y1="115" x2="128" y2="115" stroke="#FF6B35" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Calibration curve graph */}
          <polyline
            fill="none"
            stroke="#151923"
            strokeWidth="1.5"
            points="155,155 155,55 320,55"
          />
          <path
            d="M 162 146 Q 210 140, 238 92 T 312 66"
            fill="none"
            stroke="#00D4FF"
            strokeWidth="2.4"
          />
          <circle cx="238" cy="92" r="4" fill="#FF6B35" />
          <text x="162" y="170" fontSize="10" fontFamily="Geist Mono, monospace" fill="#596473">
            CALIBRATED CURVE
          </text>
        </g>
      )}

      {stageIndex === 4 && (
        <g>
          {/* Structured review grid & verification mark */}
          <rect x="64" y="48" width="232" height="122" fill="#FFFFFF" stroke="#151923" strokeWidth="1.5" />
          <line x1="84" y1="76" x2="210" y2="76" stroke="#151923" strokeWidth="2" />
          <line x1="84" y1="98" x2="274" y2="98" stroke="#DCE2E9" strokeWidth="1.5" />
          <line x1="84" y1="118" x2="274" y2="118" stroke="#DCE2E9" strokeWidth="1.5" />
          <line x1="84" y1="138" x2="220" y2="138" stroke="#DCE2E9" strokeWidth="1.5" />
          <circle cx="256" cy="74" r="14" fill="#237A57" fillOpacity="0.14" stroke="#237A57" strokeWidth="1.6" />
          <polyline
            points="250,74 254,78 262,69"
            fill="none"
            stroke="#237A57"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
}

export function WorkflowExplorer() {
  const [stageIndex, setStageIndex] = useState(0);
  const current = WORKFLOW_STAGES[stageIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setStageIndex((i) => Math.min(WORKFLOW_STAGES.length - 1, i + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setStageIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Laboratory Workflow Explorer. Use Left and Right arrow keys to step through stages."
      className="border border-[#DCE2E9] bg-[#FFFFFF] text-[#151923]"
    >
      {/* Top Stage Stepper */}
      <div className="border-b border-[#DCE2E9] grid grid-cols-2 sm:grid-cols-5">
        {WORKFLOW_STAGES.map((stage, idx) => {
          const active = idx === stageIndex;
          return (
            <button
              key={stage.index}
              type="button"
              onClick={() => setStageIndex(idx)}
              aria-current={active ? 'step' : undefined}
              className={`px-4 py-3.5 text-left border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#DCE2E9] transition-colors ${
                active
                  ? 'bg-[#111318] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#596473] hover:bg-[#F7F9FC] hover:text-[#151923]'
              }`}
            >
              <span
                className={`block font-mono-tech text-[11px] ${
                  active ? 'text-[#00D4FF]' : 'text-[#596473]'
                }`}
              >
                {stage.index}
              </span>
              <span className="block text-xs sm:text-sm font-semibold mt-0.5 whitespace-nowrap truncate">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Split */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <StageDiagram stageIndex={stageIndex} />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-2">
              <span>Stage {current.index} of 05</span>
              <span aria-hidden="true">·</span>
              <span>{current.subtitle}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#151923] mb-3">
              {current.title}
            </h3>
            <p className="text-base text-[#151923] leading-relaxed mb-4">
              {current.explanation}
            </p>
            <div className="bg-[#F7F9FC] border border-[#DCE2E9] p-4">
              <p className="font-mono-tech text-[11px] text-[#596473] mb-1">
                Technical Consideration
              </p>
              <p className="text-sm text-[#151923] leading-relaxed">
                {current.keyConsideration}
              </p>
            </div>
          </div>

          {/* Controls & Progress */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE2E9]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
                disabled={stageIndex === 0}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-[#DCE2E9] bg-[#FFFFFF] text-[#151923] hover:bg-[#F7F9FC] disabled:opacity-40 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setStageIndex((i) => Math.min(WORKFLOW_STAGES.length - 1, i + 1))
                }
                disabled={stageIndex === WORKFLOW_STAGES.length - 1}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#111318] text-[#FFFFFF] hover:bg-[#1C2028] disabled:opacity-40 transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setStageIndex(0)}
                aria-label="Reset workflow explorer"
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium border border-[#DCE2E9] text-[#596473] hover:text-[#151923]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <span className="font-mono-tech text-xs text-[#596473]">
              Progress {stageIndex + 1} / {WORKFLOW_STAGES.length}
            </span>
          </div>
        </div>
      </div>

      {/* Educational Disclaimer */}
      <div className="border-t border-[#DCE2E9] bg-[#F7F9FC] px-6 py-3 text-xs text-[#596473]">
        Actual laboratory procedures vary depending on the specimen, test, and provider. This educational diagram illustrates general handling principles and does not display the status of an actual specimen.
      </div>
    </div>
  );
}
