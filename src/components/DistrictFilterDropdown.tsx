import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  MAHARASHTRA_REGIONS_GUIDE,
  getDistrictLabel,
} from '../data/maharashtraRegions';
import type { DistrictId, Language } from '../types/content';

interface DistrictFilterDropdownProps {
  lang: Language;
  value: 'all' | DistrictId;
  onChange: (value: 'all' | DistrictId) => void;
  districtCounts?: Partial<Record<DistrictId, number>>;
  id?: string;
  className?: string;
  tone?: 'light' | 'dark';
}

const COPY = {
  mr: {
    allDistricts: 'सर्व ३६ जिल्हे',
    searchPlaceholder: 'जिल्हा शोधा (उदा. नाशिक, पुणे, सिंधुदुर्ग)...',
    noDistrict: 'जुळणारा जिल्हा सापडला नाही',
    clear: 'जिल्हा फिल्टर काढा',
    districtsCount: '३६ जिल्हे',
  },
  hi: {
    allDistricts: 'सभी ३६ जिले',
    searchPlaceholder: 'जिला खोजें (जैसे नाशिक, पुणे, सिंधुदुर्ग)...',
    noDistrict: 'कोई जिला नहीं मिला',
    clear: 'जिला फ़िल्टर हटाएँ',
    districtsCount: '३६ जिले',
  },
  en: {
    allDistricts: 'All 36 Districts',
    searchPlaceholder: 'Search any of 36 districts (e.g. Nashik, Pune)...',
    noDistrict: 'No matching district found',
    clear: 'Clear district filter',
    districtsCount: '36 districts',
  },
};

export function DistrictFilterDropdown({
  lang,
  value,
  onChange,
  districtCounts,
  id,
  className = '',
  tone = 'light',
}: DistrictFilterDropdownProps) {
  const copy = COPY[lang];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  const groupedDistricts = useMemo(() => {
    const q = query.trim().toLowerCase();

    return MAHARASHTRA_REGIONS_GUIDE.map((division) => {
      const divMatch =
        q.length > 0 &&
        (division.officialName.en.toLowerCase().includes(q) ||
          division.officialName.mr.toLowerCase().includes(q) ||
          division.officialName.hi.toLowerCase().includes(q) ||
          division.culturalSubtitle.en.toLowerCase().includes(q));

      const districts = division.districtIds
        .map((distId) => MAHARASHTRA_DISTRICTS.find((d) => d.id === distId))
        .filter((d): d is (typeof MAHARASHTRA_DISTRICTS)[number] => Boolean(d))
        .filter((d) => {
          if (!q || divMatch) return true;
          return (
            d.name.en.toLowerCase().includes(q) ||
            d.name.mr.toLowerCase().includes(q) ||
            d.name.hi.toLowerCase().includes(q) ||
            d.id.toLowerCase().includes(q)
          );
        });

      return {
        division,
        districts,
      };
    }).filter((g) => g.districts.length > 0);
  }, [query]);

  const selectedLabel = value === 'all' ? copy.allDistricts : getDistrictLabel(value, lang);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`w-full min-w-[210px] inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
          tone === 'dark'
            ? 'bg-white text-ink-900 border-white/20 hover:border-ochre-400 shadow-xs'
            : value !== 'all'
              ? 'bg-sahyadri-50/70 text-sahyadri-950 border-sahyadri-800/40 hover:border-sahyadri-800'
              : 'bg-white text-ink-900 border-paper-200 hover:border-sahyadri-800'
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
          <span className="truncate">{selectedLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1 shrink-0">
          {value !== 'all' && (
            <span
              role="button"
              tabIndex={0}
              aria-label={copy.clear}
              onClick={(e) => {
                e.stopPropagation();
                onChange('all');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange('all');
                }
              }}
              className="w-5 h-5 rounded-full hover:bg-paper-200 inline-flex items-center justify-center text-ink-500 hover:text-ink-900"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-ink-500 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 sm:left-0 sm:right-auto mt-2 w-[300px] sm:w-[330px] rounded-2xl border border-paper-200 bg-white shadow-2xl z-50 overflow-hidden text-ink-900"
        >
          {/* Sticky Search Inside Dropdown */}
          <div className="p-2.5 border-b border-paper-200 bg-paper-50">
            <div className="relative">
              <Search
                className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 rounded-lg border border-paper-200 bg-white text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-sahyadri-800"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-800 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Scrollable All 36 Districts Grouped by 6 Official Divisions */}
          <div className="max-h-72 overflow-y-auto p-1.5 space-y-2">
            {!query.trim() && (
              <button
                type="button"
                role="option"
                aria-selected={value === 'all'}
                onClick={() => {
                  onChange('all');
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  value === 'all'
                    ? 'bg-sahyadri-800 text-white font-semibold'
                    : 'text-ink-800 hover:bg-paper-50 font-medium'
                }`}
              >
                <span>{copy.allDistricts}</span>
                {value === 'all' && <Check className="w-4 h-4 shrink-0" />}
              </button>
            )}

            {groupedDistricts.length > 0 ? (
              groupedDistricts.map(({ division, districts }) => (
                <div key={division.id} className="space-y-0.5">
                  <p className="px-3 pt-1.5 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta-700">
                    {division.officialName[lang]}
                  </p>
                  {districts.map((dist) => {
                    const selected = value === dist.id;
                    const count = districtCounts?.[dist.id] ?? 0;
                    return (
                      <button
                        key={dist.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onChange(dist.id);
                          setOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sahyadri-800 text-white font-semibold'
                            : 'text-ink-800 hover:bg-paper-50'
                        }`}
                      >
                        <span className="truncate">{dist.name[lang]}</span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          {count > 0 && (
                            <span
                              className={`text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                                selected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-sahyadri-50 text-sahyadri-800'
                              }`}
                            >
                              {count}
                            </span>
                          )}
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))
            ) : (
              <p className="px-3 py-6 text-center text-xs text-ink-500">{copy.noDistrict}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
