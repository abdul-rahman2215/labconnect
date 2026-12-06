import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, MapPin, ArrowRight } from 'lucide-react';
import { COLLECTION_LOCATIONS, CollectionLocation } from '../data/locations';
import { useLabContext } from '../context/LabContext';

interface LocationDirectoryProps {
  compact?: boolean;
  onSelectLocation?: (location: CollectionLocation) => void;
}

export function LocationDirectory({
  compact = false,
  onSelectLocation,
}: LocationDirectoryProps) {
  const navigate = useNavigate();
  const { setPreselectedCenterId } = useLabContext();

  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    COLLECTION_LOCATIONS[0].id
  );

  const cities = ['All', ...Array.from(new Set(COLLECTION_LOCATIONS.map((l) => l.city)))];

  const filtered = COLLECTION_LOCATIONS.filter((loc) => {
    const matchesCity = cityFilter === 'All' || loc.city === cityFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      loc.name.toLowerCase().includes(q) ||
      loc.locality.toLowerCase().includes(q) ||
      loc.city.toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  const handleChooseCenter = (loc: CollectionLocation) => {
    setPreselectedCenterId(loc.id);
    if (onSelectLocation) {
      onSelectLocation(loc);
    } else {
      navigate(`/book-a-test?center=${encodeURIComponent(loc.id)}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Locality Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <label htmlFor="location-search-input" className="sr-only">
            Search sample collection locations
          </label>
          <Search
            className="w-4 h-4 text-[#596473] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="location-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by center name or illustrative locality..."
            className="w-full pl-10 pr-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCE2E9] text-sm text-[#151923] placeholder-[#596473] focus:border-[#00D4FF] focus:outline-none"
          />
        </div>

        <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
          {cities.map((city) => {
            const active = cityFilter === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setCityFilter(city)}
                className={`px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#111318] text-[#FFFFFF] border-[#111318]'
                    : 'bg-[#FFFFFF] text-[#596473] border-[#DCE2E9] hover:text-[#151923]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Schematic Location Diagram + Center Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {!compact && (
          <div className="lg:col-span-5 border border-[#DCE2E9] bg-[#111318] text-[#FFFFFF] p-5 flex flex-col justify-between">
            <div>
              <p className="font-mono-tech text-xs text-[#00D4FF] mb-1">
                Schematic Network Overview
              </p>
              <h3 className="font-display text-lg font-semibold mb-2">
                Illustrative Collection Center Grid
              </h3>
              <p className="text-xs text-[#E8EDF2]/75 mb-4 leading-relaxed">
                Non-geographic schematic reference displaying fictional sample collection points. Does not reflect live availability, distance, or verified street addresses.
              </p>
            </div>

            <svg
              viewBox="0 0 320 220"
              className="w-full h-auto bg-[#1C2028] border border-[#343B45]"
              role="img"
              aria-label="Schematic layout diagram of four fictional collection centers"
            >
              {/* Grid axes */}
              {[55, 110, 165].map((y) => (
                <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#343B45" strokeWidth="1" strokeDasharray="3 4" />
              ))}
              {[80, 160, 240].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#343B45" strokeWidth="1" strokeDasharray="3 4" />
              ))}

              {/* Connecting schematic lines */}
              <polyline
                fill="none"
                stroke="#343B45"
                strokeWidth="1.5"
                points={COLLECTION_LOCATIONS.map(
                  (l) => `${(l.coordinates.x / 100) * 320},${(l.coordinates.y / 100) * 220}`
                ).join(' ')}
              />

              {COLLECTION_LOCATIONS.map((loc) => {
                const cx = (loc.coordinates.x / 100) * 320;
                const cy = (loc.coordinates.y / 100) * 220;
                const isSelected = expandedId === loc.id;
                const isVisible = filtered.some((f) => f.id === loc.id);
                return (
                  <g
                    key={loc.id}
                    onClick={() => setExpandedId(loc.id)}
                    className="cursor-pointer"
                    opacity={isVisible ? 1 : 0.35}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 11 : 7}
                      fill="#111318"
                      stroke={isSelected ? '#FF6B35' : '#00D4FF'}
                      strokeWidth="2"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="3"
                      fill={isSelected ? '#FF6B35' : '#00D4FF'}
                    />
                    <text
                      x={cx}
                      y={cy - 14}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="Geist Mono, monospace"
                      fill="#E8EDF2"
                    >
                      {loc.code} · {loc.city}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        <div className={compact ? 'lg:col-span-12' : 'lg:col-span-7'}>
          {filtered.length === 0 ? (
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 text-sm text-[#596473]">
              No illustrative collection centers match your filter criteria.
            </div>
          ) : (
            <div className="border border-[#DCE2E9] bg-[#FFFFFF] divide-y divide-[#DCE2E9]">
              {filtered.map((loc) => {
                const isExpanded = expandedId === loc.id;
                return (
                  <div key={loc.id} className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono-tech text-[#596473] mb-1">
                          <span>{loc.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{loc.city}</span>
                          <span aria-hidden="true">·</span>
                          <span>{loc.schematicZone}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#151923]">
                          {loc.name}
                        </h3>
                        <p className="text-sm text-[#596473] flex items-center gap-1.5 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-[#596473] shrink-0" aria-hidden="true" />
                          <span>{loc.locality}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : loc.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[#DCE2E9] bg-[#F7F9FC] text-[#151923] hover:border-[#111318]"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Location Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[#DCE2E9] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#151923]">
                        <div>
                          <p className="font-mono-tech text-[#596473] mb-1">
                            Illustrative Hours
                          </p>
                          <p className="leading-relaxed">{loc.illustrativeHours}</p>
                        </div>
                        <div>
                          <p className="font-mono-tech text-[#596473] mb-1">
                            General Collection Scope
                          </p>
                          <p className="leading-relaxed">{loc.collectionServices}</p>
                        </div>
                        <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                          <p className="text-[#596473]">
                            <strong className="text-[#151923]">Accessibility:</strong>{' '}
                            {loc.accessibilityInfo}
                          </p>
                          <button
                            type="button"
                            onClick={() => handleChooseCenter(loc)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111318] text-[#FFFFFF] text-xs font-semibold hover:bg-[#1C2028] whitespace-nowrap shrink-0"
                          >
                            <span>Prefer This Center</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
