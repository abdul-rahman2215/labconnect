import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ScanLine,
  Eye,
  Move,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useLabContext } from '../context/LabContext';

type SpecimenKey = 'erythrocytes' | 'leukocytes' | 'botanical' | 'microcrystal';

interface SpecimenDefinition {
  id: SpecimenKey;
  code: string;
  name: string;
  referenceNote: string;
  scaleMicrons: number;
  annotations: {
    label: string;
    detail: string;
    xPct: number;
    yPct: number;
  }[];
}

const SPECIMENS: SpecimenDefinition[] = [
  {
    id: 'erythrocytes',
    code: 'REF-01',
    name: 'Erythrocyte Illustration',
    referenceNote: 'Educational biconcave disc morphology schematic',
    scaleMicrons: 7.5,
    annotations: [
      {
        label: 'Biconcave Profile',
        detail: 'Central pallor illustrates thinner disc center (~7–8 µm ref)',
        xPct: 34,
        yPct: 36,
      },
      {
        label: 'Membrane Contour',
        detail: 'Flexible lipid bilayer perimeter geometry',
        xPct: 68,
        yPct: 62,
      },
    ],
  },
  {
    id: 'leukocytes',
    code: 'REF-02',
    name: 'Leukocyte Illustration',
    referenceNote: 'Educational multi-lobed nucleus & granule schematic',
    scaleMicrons: 13.0,
    annotations: [
      {
        label: 'Lobed Nuclear Geometry',
        detail: 'Segmented nuclear lobes rendered as optical reference',
        xPct: 48,
        yPct: 42,
      },
      {
        label: 'Cytoplasmic Field',
        detail: 'Fine granular distribution across cell boundary',
        xPct: 72,
        yPct: 70,
      },
    ],
  },
  {
    id: 'botanical',
    code: 'REF-03',
    name: 'Botanical Epidermis',
    referenceNote: 'Optical calibration reference using plant cell wall lattice',
    scaleMicrons: 32.0,
    annotations: [
      {
        label: 'Cellulose Wall Grid',
        detail: 'Polygonal structural matrix for optical edge sharpness',
        xPct: 30,
        yPct: 48,
      },
      {
        label: 'Stomatal Aperture',
        detail: 'Paired guard-cell geometry for focus depth testing',
        xPct: 66,
        yPct: 34,
      },
    ],
  },
  {
    id: 'microcrystal',
    code: 'REF-04',
    name: 'Mineral Micro-Lattice',
    referenceNote: 'Refractive geometric facet reference for optical contrast',
    scaleMicrons: 18.0,
    annotations: [
      {
        label: 'Crystalline Facet',
        detail: 'Sharp rectilinear edges calibrate focus plane precision',
        xPct: 40,
        yPct: 30,
      },
      {
        label: 'Refraction Boundary',
        detail: 'High-contrast edge transition under oblique light',
        xPct: 62,
        yPct: 68,
      },
    ],
  },
];

function drawSpecimenScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  specimen: SpecimenKey,
  zoom: number,
  focusOffset: number,
  panX: number,
  panY: number,
  scanned: boolean
) {
  ctx.clearRect(0, 0, width, height);

  // Base optical darkfield chamber
  const bg = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.08,
    width * 0.5,
    height * 0.5,
    width * 0.7
  );
  bg.addColorStop(0, '#1C222D');
  bg.addColorStop(0.75, '#13171F');
  bg.addColorStop(1, '#0D1015');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const blurPx = Math.abs(focusOffset) * 0.85;
  ctx.save();
  if ('filter' in ctx && blurPx > 0.1) {
    ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
  }

  ctx.translate(width / 2 + panX, height / 2 + panY);
  ctx.scale(zoom, zoom);

  if (specimen === 'erythrocytes') {
    const cells = [
      { x: -115, y: -55, r: 34, tilt: 0.92 },
      { x: -30, y: -80, r: 31, tilt: 0.85 },
      { x: 68, y: -52, r: 35, tilt: 0.96 },
      { x: -85, y: 38, r: 36, tilt: 0.9 },
      { x: 10, y: 12, r: 38, tilt: 0.95 },
      { x: 105, y: 40, r: 32, tilt: 0.88 },
      { x: -24, y: 92, r: 30, tilt: 0.86 },
      { x: 126, y: -88, r: 28, tilt: 0.92 },
    ];
    cells.forEach((cell) => {
      ctx.save();
      ctx.translate(cell.x, cell.y);
      ctx.scale(1, cell.tilt);

      const grad = ctx.createRadialGradient(0, 0, cell.r * 0.18, 0, 0, cell.r);
      grad.addColorStop(0, scanned ? 'rgba(0, 212, 255, 0.28)' : 'rgba(130, 34, 42, 0.72)');
      grad.addColorStop(0.55, scanned ? 'rgba(255, 107, 53, 0.52)' : 'rgba(214, 68, 72, 0.88)');
      grad.addColorStop(0.88, scanned ? 'rgba(0, 212, 255, 0.85)' : 'rgba(242, 118, 110, 0.95)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.12)');

      ctx.beginPath();
      ctx.arc(0, 0, cell.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = scanned ? 1.4 / zoom : 0.9 / zoom;
      ctx.strokeStyle = scanned ? '#00D4FF' : 'rgba(255, 180, 175, 0.55)';
      ctx.stroke();

      // Central biconcave depression ring
      ctx.beginPath();
      ctx.arc(0, 0, cell.r * 0.42, 0, Math.PI * 2);
      ctx.strokeStyle = scanned ? 'rgba(0, 212, 255, 0.65)' : 'rgba(255, 220, 215, 0.25)';
      ctx.lineWidth = 0.8 / zoom;
      ctx.stroke();
      ctx.restore();
    });
  } else if (specimen === 'leukocytes') {
    // Background small erythrocytes for optical scale
    const bgCells = [
      { x: -130, y: -70, r: 26 },
      { x: 120, y: -62, r: 28 },
      { x: -110, y: 78, r: 27 },
      { x: 118, y: 74, r: 25 },
    ];
    bgCells.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(205, 76, 78, 0.48)';
      ctx.fill();
      ctx.strokeStyle = scanned ? 'rgba(0,212,255,0.4)' : 'rgba(240,150,150,0.3)';
      ctx.lineWidth = 1 / zoom;
      ctx.stroke();
    });

    // Primary leukocyte schematic
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    const cyto = ctx.createRadialGradient(0, 0, 12, 0, 0, 68);
    cyto.addColorStop(0, 'rgba(216, 232, 248, 0.26)');
    cyto.addColorStop(1, 'rgba(130, 178, 224, 0.16)');
    ctx.fillStyle = cyto;
    ctx.fill();
    ctx.strokeStyle = scanned ? '#00D4FF' : '#9AC7EE';
    ctx.lineWidth = 1.6 / zoom;
    ctx.stroke();

    // Multi-lobed nucleus
    const lobes = [
      { x: -22, y: -12, r: 19 },
      { x: 14, y: -18, r: 17 },
      { x: 18, y: 18, r: 18 },
      { x: -16, y: 20, r: 15 },
    ];
    lobes.forEach((l) => {
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.fillStyle = scanned ? 'rgba(0, 212, 255, 0.42)' : 'rgba(92, 118, 214, 0.72)';
      ctx.fill();
      ctx.strokeStyle = scanned ? '#FFFFFF' : 'rgba(196, 212, 255, 0.6)';
      ctx.lineWidth = 1 / zoom;
      ctx.stroke();
    });

    // Fine cytoplasmic granules
    for (let i = 0; i < 36; i++) {
      const angle = i * 1.37;
      const dist = 34 + (i % 5) * 6;
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = scanned ? '#FF6B35' : 'rgba(210, 230, 250, 0.55)';
      ctx.fill();
    }
  } else if (specimen === 'botanical') {
    const cols = 6;
    const rows = 4;
    const cellW = 72;
    const cellH = 54;
    for (let r = -rows; r <= rows; r++) {
      for (let c = -cols; c <= cols; c++) {
        const offsetX = (r % 2) * (cellW * 0.5);
        const cx = c * cellW + offsetX;
        const cy = r * cellH;
        ctx.beginPath();
        ctx.moveTo(cx - cellW * 0.45, cy - cellH * 0.35);
        ctx.lineTo(cx + cellW * 0.45, cy - cellH * 0.35);
        ctx.lineTo(cx + cellW * 0.5, cy);
        ctx.lineTo(cx + cellW * 0.45, cy + cellH * 0.35);
        ctx.lineTo(cx - cellW * 0.45, cy + cellH * 0.35);
        ctx.lineTo(cx - cellW * 0.5, cy);
        ctx.closePath();

        ctx.fillStyle =
          (r + c) % 3 === 0
            ? 'rgba(35, 122, 87, 0.24)'
            : 'rgba(35, 122, 87, 0.12)';
        ctx.fill();
        ctx.strokeStyle = scanned ? '#00D4FF' : 'rgba(130, 218, 178, 0.55)';
        ctx.lineWidth = 1.2 / zoom;
        ctx.stroke();

        // Central vacuole / organelle contour
        ctx.beginPath();
        ctx.ellipse(cx, cy, cellW * 0.16, cellH * 0.18, 0, 0, Math.PI * 2);
        ctx.fillStyle = scanned ? 'rgba(255, 107, 53, 0.28)' : 'rgba(84, 184, 140, 0.26)';
        ctx.fill();
      }
    }

    // Stomatal guard cell calibration feature
    ctx.save();
    ctx.translate(46, -24);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 15, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#00D4FF';
    ctx.lineWidth = 1.5 / zoom;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 4, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#111318';
    ctx.fill();
    ctx.restore();
  } else {
    // Mineral Micro-Lattice
    const facets = [
      { x: -75, y: -42, w: 66, h: 42, a: -0.25 },
      { x: 10, y: -62, w: 58, h: 58, a: 0.42 },
      { x: -18, y: 12, w: 82, h: 48, a: 0.12 },
      { x: 76, y: 26, w: 54, h: 54, a: -0.52 },
      { x: -95, y: 48, w: 46, h: 46, a: 0.65 },
    ];
    facets.forEach((f, idx) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.a);
      ctx.fillStyle =
        idx % 2 === 0 ? 'rgba(232, 237, 242, 0.16)' : 'rgba(0, 212, 255, 0.14)';
      ctx.strokeStyle = scanned ? '#00D4FF' : '#DCE2E9';
      ctx.lineWidth = 1.3 / zoom;
      ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
      ctx.strokeRect(-f.w / 2, -f.h / 2, f.w, f.h);

      // Diagonal cleavage plane
      ctx.beginPath();
      ctx.moveTo(-f.w / 2, -f.h / 2);
      ctx.lineTo(f.w / 2, f.h / 2);
      ctx.strokeStyle = scanned ? '#FF6B35' : 'rgba(220, 226, 233, 0.35)';
      ctx.lineWidth = 0.9 / zoom;
      ctx.stroke();
      ctx.restore();
    });
  }

  ctx.restore();

  // Subtle calibrated stage perimeter ring (optical lens frame)
  ctx.save();
  ctx.strokeStyle = 'rgba(220, 226, 233, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function DigitalMicroscope() {
  const { prefersReducedMotion, motionPaused } = useLabContext();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeSpecimen, setActiveSpecimen] = useState<SpecimenKey>('erythrocytes');
  const [zoom, setZoom] = useState<number>(1.3);
  const [focusOffset, setFocusOffset] = useState<number>(0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const [scanProgress, setScanProgress] = useState<number>(0); // 0 = resting, 0..100 scanning
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanRevealed, setScanRevealed] = useState<boolean>(false);
  const [canvasSupported, setCanvasSupported] = useState<boolean>(true);
  const [isInView, setIsInView] = useState<boolean>(true);

  const currentSpecimen =
    SPECIMENS.find((s) => s.id === activeSpecimen) || SPECIMENS[0];

  // Observe visibility to avoid offscreen rendering work
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Draw Canvas when parameters change
  useEffect(() => {
    if (!isInView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCanvasSupported(false);
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(320, Math.round(rect.width * dpr));
    const targetH = Math.max(240, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    drawSpecimenScene(
      ctx,
      rect.width,
      rect.height,
      activeSpecimen,
      zoom,
      focusOffset,
      pan.x,
      pan.y,
      scanRevealed || isScanning
    );
    ctx.restore();
  }, [activeSpecimen, zoom, focusOffset, pan, scanRevealed, isScanning, isInView]);

  // Triggered Precision Scan Reveal animation
  const triggerScan = useCallback(() => {
    if (prefersReducedMotion || motionPaused) {
      setScanRevealed((prev) => !prev);
      setScanProgress(100);
      setIsScanning(false);
      return;
    }

    setIsScanning(true);
    setScanRevealed(false);
    setScanProgress(0);

    const duration = 850;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      if (document.visibilityState === 'hidden') {
        setIsScanning(false);
        setScanRevealed(true);
        setScanProgress(100);
        return;
      }
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setScanProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsScanning(false);
        setScanRevealed(true);
        setScanProgress(100);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, motionPaused]);

  const handleReset = () => {
    setZoom(1.3);
    setFocusOffset(0);
    setPan({ x: 0, y: 0 });
    setIsScanning(false);
    setScanRevealed(false);
    setScanProgress(0);
  };

  const clampPan = (x: number, y: number) => ({
    x: Math.max(-110, Math.min(110, x)),
    y: Math.max(-90, Math.min(90, y)),
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy));
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handleViewportKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 16;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPan((p) => clampPan(p.x, p.y + step));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPan((p) => clampPan(p.x, p.y - step));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPan((p) => clampPan(p.x + step, p.y));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPan((p) => clampPan(p.x - step, p.y));
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoom((z) => Math.min(3.0, Number((z + 0.2).toFixed(1))));
    } else if (e.key === '-') {
      e.preventDefault();
      setZoom((z) => Math.max(0.8, Number((z - 0.2).toFixed(1))));
    }
  };

  const opticalSharpnessLabel =
    Math.abs(focusOffset) <= 1.2
      ? 'Calibrated Sharp'
      : Math.abs(focusOffset) <= 4
      ? 'Slight Defocus'
      : 'Out of Focal Plane';

  return (
    <div
      ref={containerRef}
      className="border border-[#343B45] bg-[#14171E] text-[#FFFFFF]"
      aria-label="Interactive Digital Microscope Educational Visualization"
    >
      {/* Top Specimen Selector Strip */}
      <div className="border-b border-[#343B45] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono-tech text-[#E8EDF2]/80">
          <Eye className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
          <span>{currentSpecimen.code}</span>
          <span aria-hidden="true">·</span>
          <span>{currentSpecimen.name}</span>
        </div>

        <div
          role="tablist"
          aria-label="Select specimen illustration"
          className="flex flex-wrap items-center gap-1"
        >
          {SPECIMENS.map((spec) => {
            const active = spec.id === activeSpecimen;
            return (
              <button
                key={spec.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveSpecimen(spec.id);
                  setScanRevealed(false);
                  setScanProgress(0);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                  active
                    ? 'bg-[#00D4FF] text-[#111318] border-[#00D4FF]'
                    : 'bg-[#1C2028] text-[#E8EDF2] border-[#343B45] hover:border-[#00D4FF]/60'
                }`}
              >
                {spec.name.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Microscope Optical Viewport */}
      <div
        tabIndex={0}
        role="application"
        aria-label={`Microscope viewport showing ${currentSpecimen.name}. Use arrow keys to pan and plus or minus to zoom.`}
        onKeyDown={handleViewportKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-[320px] sm:h-[380px] overflow-hidden select-none touch-none ${
          dragging ? 'cursor-grabbing' : 'cursor-crosshair'
        }`}
      >
        {canvasSupported ? (
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-hidden="true"
          />
        ) : (
          /* Static SVG Educational Fallback */
          <svg
            viewBox="0 0 600 380"
            className="w-full h-full bg-[#14171E]"
            role="img"
            aria-label={`${currentSpecimen.name} static educational diagram`}
          >
            <circle cx="300" cy="190" r="140" fill="#1C2028" stroke="#343B45" />
            <circle cx="260" cy="160" r="32" fill="#D64448" fillOpacity="0.7" />
            <circle cx="340" cy="210" r="34" fill="#D64448" fillOpacity="0.7" />
            <circle cx="310" cy="145" r="28" fill="#D64448" fillOpacity="0.6" />
          </svg>
        )}

        {/* Restrained Optical Measurement Reticle SVG Overlay */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 600 380"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Corner calibration brackets */}
          <path d="M 18 38 L 18 18 L 38 18" stroke="#00D4FF" strokeWidth="1.2" fill="none" strokeOpacity="0.65" />
          <path d="M 562 18 L 582 18 L 582 38" stroke="#00D4FF" strokeWidth="1.2" fill="none" strokeOpacity="0.65" />
          <path d="M 18 342 L 18 362 L 38 362" stroke="#00D4FF" strokeWidth="1.2" fill="none" strokeOpacity="0.65" />
          <path d="M 562 362 L 582 362 L 582 342" stroke="#00D4FF" strokeWidth="1.2" fill="none" strokeOpacity="0.65" />

          {/* Center fine crosshair */}
          <line x1="286" y1="190" x2="296" y2="190" stroke="#E8EDF2" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="304" y1="190" x2="314" y2="190" stroke="#E8EDF2" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="300" y1="176" x2="300" y2="186" stroke="#E8EDF2" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="300" y1="194" x2="300" y2="204" stroke="#E8EDF2" strokeOpacity="0.45" strokeWidth="1" />
        </svg>

        {/* Precision Scan Reveal Sweep & Clipped Educational Layer */}
        {(isScanning || scanRevealed) && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              clipPath: `inset(0 ${Math.max(0, 100 - scanProgress)}% 0 0)`,
            }}
          >
            {/* Subtle optical grid inside scanned region */}
            <div
              className="w-full h-full opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(0,212,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,212,255,0.45) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />

            {/* Educational annotations revealed after scan */}
            {currentSpecimen.annotations.map((ann) => (
              <div
                key={ann.label}
                style={{ left: `${ann.xPct}%`, top: `${ann.yPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 bg-[#111318]/90 border border-[#00D4FF] px-2.5 py-1.5 max-w-[200px]"
              >
                <p className="font-mono-tech text-[11px] font-medium text-[#00D4FF] leading-tight">
                  {ann.label}
                </p>
                <p className="text-[11px] text-[#E8EDF2] leading-snug mt-0.5">
                  {ann.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Active Scan Line */}
        {isScanning && (
          <div
            aria-hidden="true"
            style={{ left: `${scanProgress}%` }}
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#00D4FF]"
          />
        )}

        {/* Optical readout overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-[11px] font-mono-tech text-[#E8EDF2]/80">
          <div className="bg-[#111318]/85 border border-[#343B45] px-2.5 py-1">
            <span>MAG {(zoom * 100).toFixed(0)}%</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>SCALE ~{(currentSpecimen.scaleMicrons / zoom).toFixed(1)} µm/div</span>
          </div>
          <div className="bg-[#111318]/85 border border-[#343B45] px-2.5 py-1">
            <span>FOCUS: {opticalSharpnessLabel}</span>
          </div>
        </div>
      </div>

      {/* Microscope Precision Controls */}
      <div className="border-t border-[#343B45] p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#181C24]">
        {/* Magnification Control */}
        <div className="md:col-span-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="microscope-zoom" className="text-[#E8EDF2] font-medium">
              Magnification
            </label>
            <span className="font-mono-tech text-[#00D4FF]">
              {zoom.toFixed(1)}x
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.2).toFixed(1))))}
              aria-label="Decrease magnification"
              className="p-2 border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#00D4FF] transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <input
              id="microscope-zoom"
              type="range"
              min="0.8"
              max="3.0"
              step="0.1"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-full accent-[#00D4FF] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3.0, Number((z + 0.2).toFixed(1))))}
              aria-label="Increase magnification"
              className="p-2 border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#00D4FF] transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optical Focus Control */}
        <div className="md:col-span-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="microscope-focus" className="text-[#E8EDF2] font-medium">
              Optical Focus Plane
            </label>
            <span className="font-mono-tech text-[#E8EDF2]/80">
              {focusOffset === 0 ? '0.0 mm' : `${focusOffset > 0 ? '+' : ''}${focusOffset.toFixed(1)} mm`}
            </span>
          </div>
          <input
            id="microscope-focus"
            type="range"
            min="-8"
            max="8"
            step="0.5"
            value={focusOffset}
            onChange={(e) => setFocusOffset(parseFloat(e.target.value))}
            className="w-full accent-[#00D4FF] cursor-pointer"
          />
        </div>

        {/* Scan & Pan / Reset Actions */}
        <div className="md:col-span-4 flex flex-wrap items-center justify-start md:justify-end gap-2">
          {/* Accessible keyboard/button stage pan */}
          <div className="flex items-center border border-[#343B45] bg-[#1C2028]" aria-label="Stage pan controls">
            <button
              type="button"
              onClick={() => setPan((p) => clampPan(p.x + 18, p.y))}
              aria-label="Pan stage left"
              className="p-2 text-[#E8EDF2] hover:text-[#00D4FF]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPan((p) => clampPan(p.x, p.y + 18))}
              aria-label="Pan stage up"
              className="p-2 text-[#E8EDF2] hover:text-[#00D4FF]"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPan((p) => clampPan(p.x, p.y - 18))}
              aria-label="Pan stage down"
              className="p-2 text-[#E8EDF2] hover:text-[#00D4FF]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPan((p) => clampPan(p.x - 18, p.y))}
              aria-label="Pan stage right"
              className="p-2 text-[#E8EDF2] hover:text-[#00D4FF]"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={triggerScan}
            disabled={isScanning}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#00D4FF] text-[#111318] hover:bg-[#33DDFF] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <ScanLine className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{scanRevealed ? 'Rescan' : 'Explore specimen illustration'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset microscope view"
            className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium border border-[#343B45] bg-[#1C2028] text-[#E8EDF2] hover:border-[#00D4FF] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Educational Notice */}
      <div className="border-t border-[#343B45] px-4 py-2.5 bg-[#111318] flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8EDF2]/75">
        <span className="flex items-center gap-1.5">
          <Move className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
          <span>{currentSpecimen.referenceNote}</span>
        </span>
        <span>
          Interactive scientific visualization for general educational purposes. Not a patient specimen or diagnostic result.
        </span>
      </div>
    </div>
  );
}
