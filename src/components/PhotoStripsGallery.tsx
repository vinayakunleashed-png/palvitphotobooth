import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CUSTOM_STRIP_SPECS,
  PHOTO_STRIPS,
  type PhotoStripItem,
  type StripCategory,
} from '../data/palvitData';
import { trackEvent } from '../utils/tracking';

export type StripFilterTab = 'All' | StripCategory;

interface PhotoStripsGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceName: string, sourceTrack?: string) => void;
}

const STRIP_FILTER_TABS: StripFilterTab[] = [
  'All',
  'Weddings & Sangeet',
  'Corporate & Activations',
  'Birthdays',
  'VIP & Red Carpet',
];

export function PhotoStripsGallery({
  isOpen,
  onClose,
  onSelectService,
}: PhotoStripsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<StripFilterTab>('All');
  const [zoomStripId, setZoomStripId] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const displayedStrips = useMemo<PhotoStripItem[]>(() => {
    if (activeFilter === 'All') {
      return PHOTO_STRIPS;
    }
    return PHOTO_STRIPS.filter((strip) => strip.categories.includes(activeFilter));
  }, [activeFilter]);

  const zoomIndex = useMemo(() => {
    if (!zoomStripId) return null;
    const idx = displayedStrips.findIndex((s) => s.id === zoomStripId);
    return idx >= 0 ? idx : null;
  }, [zoomStripId, displayedStrips]);

  const activeZoomStrip =
    zoomIndex !== null ? displayedStrips[zoomIndex] : null;

  // Lock background scroll while modal is open & handle Escape / Arrow keys
  useEffect(() => {
    if (!isOpen) {
      setZoomStripId(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomIndex !== null) {
          setZoomStripId(null);
        } else {
          onClose();
        }
        return;
      }
      if (zoomIndex !== null) {
        if (e.key === 'ArrowRight') {
          const nextIdx = (zoomIndex + 1) % displayedStrips.length;
          setZoomStripId(displayedStrips[nextIdx].id);
        }
        if (e.key === 'ArrowLeft') {
          const prevIdx =
            (zoomIndex - 1 + displayedStrips.length) % displayedStrips.length;
          setZoomStripId(displayedStrips[prevIdx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, zoomIndex, displayedStrips, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Strip Photo Booth 10-photo collection"
      onWheelCapture={(e) => e.stopPropagation()}
      onTouchMoveCapture={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 bg-[#121212]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop click outside closes */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (zoomIndex !== null) setZoomStripId(null);
          else onClose();
        }}
        className="absolute inset-0"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-[1160px] max-h-[92vh] bg-[#FFFDF8] text-[#121212] rounded-2xl border border-[#E2D9C8] shadow-2xl flex flex-col overflow-hidden">
        {/* Sticky Top Header Bar */}
        <div className="px-5 sm:px-8 py-4 sm:py-5 bg-[#121212] text-[#F6F1E7] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-[#C9A25B]">
              Strip Photo Booth · {PHOTO_STRIPS.length} Real Event Samples
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F1E7] truncate">
              {activeZoomStrip
                ? activeZoomStrip.title
                : 'Custom Photo Strips Gallery'}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-track="strip-modal-request-quote"
              data-booth="Strip Photo Booth"
              onClick={() => {
                onClose();
                trackEvent('strip_modal_quote_cta', {
                  booth: 'Strip Photo Booth',
                  label: activeZoomStrip ? activeZoomStrip.title : 'Modal Header',
                });
                onSelectService('Strip Photo Booth', 'strip-modal-request-quote');
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Strip Photo Booth gallery"
              className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F6F1E7] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body (either full-res Zoom Lightbox or 10-photo categorized grid) */}
        {activeZoomStrip && zoomIndex !== null ? (
          <div
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              if (startX === null || endX === null) return;
              const delta = endX - startX;
              if (Math.abs(delta) > 45) {
                const targetIdx =
                  delta < 0
                    ? (zoomIndex + 1) % displayedStrips.length
                    : (zoomIndex - 1 + displayedStrips.length) %
                      displayedStrips.length;
                setZoomStripId(displayedStrips[targetIdx].id);
              }
            }}
            className="flex-1 bg-[#121212] text-[#F6F1E7] flex flex-col justify-between p-4 sm:p-6 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <button
                type="button"
                onClick={() => setZoomStripId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-[#F6F1E7] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to all {displayedStrips.length} strips</span>
              </button>

              <span className="text-xs text-[#C9A25B] tabular-nums">
                {zoomIndex + 1} / {displayedStrips.length}
              </span>
            </div>

            <div className="relative flex-1 flex items-center justify-center min-h-0 my-2">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (zoomIndex - 1 + displayedStrips.length) %
                    displayedStrips.length;
                  setZoomStripId(displayedStrips[prevIdx].id);
                }}
                aria-label="Previous photo strip"
                className="absolute left-1 sm:left-3 z-10 p-3 rounded-full bg-[#121212]/80 hover:bg-[#C9A25B] hover:text-[#121212] text-[#F6F1E7] border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                key={activeZoomStrip.id}
                src={activeZoomStrip.src}
                alt={activeZoomStrip.alt}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] w-auto max-w-full object-contain rounded-lg"
              />

              <button
                type="button"
                onClick={() => {
                  const nextIdx = (zoomIndex + 1) % displayedStrips.length;
                  setZoomStripId(displayedStrips[nextIdx].id);
                }}
                aria-label="Next photo strip"
                className="absolute right-1 sm:right-3 z-10 p-3 rounded-full bg-[#121212]/80 hover:bg-[#C9A25B] hover:text-[#121212] text-[#F6F1E7] border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F6F1E7]/75">
              <div>
                <p className="text-[#C9A25B] font-medium">
                  {activeZoomStrip.categories.join(' · ')} — {activeZoomStrip.specLabel}
                </p>
                <p className="mt-0.5">{activeZoomStrip.caption}</p>
              </div>
              {activeZoomStrip.vipSample && (
                <p className="text-[11px] text-[#F6F1E7]/55 shrink-0">
                  Displayed subject to client &amp; event permissions.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8"
          >
            {/* Filter Bar + Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter strip photos by event type"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE2D3] rounded-xl w-fit"
              >
                {STRIP_FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab;
                  const count =
                    tab === 'All'
                      ? PHOTO_STRIPS.length
                      : PHOTO_STRIPS.filter((s) => s.categories.includes(tab)).length;

                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-track={`modal-filter-${tab.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      onClick={() => {
                        setActiveFilter(tab);
                        trackEvent('strip_modal_filter', { label: tab });
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#121212] text-[#F6F1E7]'
                          : 'text-[#4A453E] hover:text-[#121212]'
                      }`}
                    >
                      {tab} ({count})
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#6B6256]">
                Click any strip card to inspect full size
              </p>
            </div>

            {/* All 10 Uploaded Strip Photos in Uniform Gallery Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {displayedStrips.map((strip) => (
                <article
                  key={`${activeFilter}-${strip.id}`}
                  className="group bg-[#F6F1E7] border border-[#E2D9C8] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <button
                    type="button"
                    data-track={`modal-strip-zoom-${strip.id}`}
                    onClick={() => {
                      trackEvent('strip_zoom_open', {
                        booth: 'Strip Photo Booth',
                        label: strip.title,
                      });
                      setZoomStripId(strip.id);
                    }}
                    aria-label={`Inspect ${strip.title} full screen`}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#181715] border-b border-[#E2D9C8] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
                  >
                    {strip.editorialFlatlay ? (
                      <img
                        src={strip.src}
                        alt={strip.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="w-full h-full p-3 flex items-center justify-center bg-[#181715]">
                        <img
                          src={strip.src}
                          alt={strip.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="max-w-full max-h-full w-auto h-auto object-contain rounded-sm shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#121212]/75 backdrop-blur-sm border border-white/20 flex items-center justify-center text-[#F6F1E7] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div className="p-4 space-y-1.5">
                    <p className="text-[11px] font-medium text-[#8A682C]">
                      {strip.categories.join(' · ')}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#121212] leading-snug">
                      {strip.title}
                    </h3>
                    <p className="text-xs text-[#4A453E] leading-relaxed">
                      {strip.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Custom Strip Print Specs */}
            <div className="bg-[#121212] text-[#F6F1E7] rounded-xl p-5 sm:p-6 border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C9A25B]">
                    Custom Strip Print Specs
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F6F1E7] mt-0.5">
                    Every Strip Tailored Before Your Event
                  </h3>
                </div>
                <button
                  type="button"
                  data-track="strip-modal-footer-quote"
                  data-booth="Strip Photo Booth"
                  onClick={() => {
                    onClose();
                    trackEvent('strip_modal_quote_cta', {
                      booth: 'Strip Photo Booth',
                      label: 'Specs Bar',
                    });
                    onSelectService('Strip Photo Booth', 'strip-modal-footer-quote');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
                >
                  <span>Request Quote for Strip Photo Booth</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CUSTOM_STRIP_SPECS.map((spec) => (
                  <div key={spec.title} className="space-y-1">
                    <h4 className="font-sans text-xs font-semibold text-[#F6F1E7]">
                      {spec.title}
                    </h4>
                    <p className="text-xs text-[#F6F1E7]/70 leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Discreet Permission Footnote */}
            <p className="flex items-start gap-2 text-xs text-[#6B6256] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#8A682C] shrink-0 mt-0.5" />
              <span>
                Featured VIP, milestone birthday, and brand activation strip samples reflect past live setups by Palvit Photobooth and remain subject to client and event usage permissions.
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
