import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Film, Images, Play, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/palvitData';
import { PictureMedia } from './PictureMedia';
import { trackEvent } from '../utils/tracking';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceName: string, sourceTrack?: string) => void;
  onOpenStripModal: () => void;
}

type ServiceCategoryFilter =
  | 'all'
  | 'photo-print'
  | 'motion-video'
  | 'interactive-craft';

export function ServicesSection({
  onSelectService,
  onOpenStripModal,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryFilter>('all');
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-card-anim');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, container);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [activeCategory]);

  const filterTabs: { id: ServiceCategoryFilter; label: string }[] = [
    { id: 'all', label: `All Booths (${SERVICES.length})` },
    { id: 'photo-print', label: 'Photo & Print' },
    { id: 'motion-video', label: '360° & Motion' },
    { id: 'interactive-craft', label: 'Interactive & Craft' },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 md:py-28 bg-[#F6F1E7] text-[#121212] border-b border-[#E2D9C8] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A682C] mb-2.5">
              Curated Photo Booths &amp; Event Activities
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#121212] text-balance">
              Experiences Crafted for Live Celebrations
            </h2>
          </div>

          <p className="text-sm text-[#4A453E] max-w-sm leading-relaxed">
            Every setup is customized with your wedding monogram, party theme, or brand identity—click Strip Photo Booth to inspect all 10 uploaded strip samples.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter booth experiences by type"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE2D3] rounded-xl w-fit"
          >
            {filterTabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-track={`filter-booth-${tab.id}`}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    trackEvent('booth_filter_tab', { label: tab.label });
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] ${
                    active
                      ? 'bg-[#121212] text-[#F6F1E7]'
                      : 'text-[#4A453E] hover:text-[#121212]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-track="quick-open-10-strips"
            onClick={() => {
              trackEvent('strip_gallery_modal_open', { label: 'Services Header Button' });
              onOpenStripModal();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#121212] hover:bg-[#24211D] text-[#F6F1E7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
          >
            <Images className="w-3.5 h-3.5 text-[#C9A25B]" />
            <span>Open 10 Strip Photo Samples</span>
          </button>
        </div>

        {/* Mobile snap hint */}
        <p className="sm:hidden text-xs font-medium text-[#8A682C] mb-3">
          Swipe across cards to browse experiences →
        </p>

        {/* Uniform Multi-Column Booth Grid (3 columns desktop, 2 columns tablet, snap rail mobile) */}
        <div
          ref={gridRef}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 sm:pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 no-scrollbar"
        >
          {visibleServices.map((service: ServiceItem, idx: number) => {
            const desktopStaggerOffset = idx % 3 === 1 ? 'lg:translate-y-6' : '';
            const isStripBooth = Boolean(service.hasStripGallery);

            return (
              <article
                key={service.id}
                id={service.anchorId}
                className={`service-card-anim scroll-mt-24 ${desktopStaggerOffset} group w-[82vw] max-w-[330px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-[#FFFDF8] border border-[#E2D9C8] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-500 ease-out hover:-translate-y-1.5`}
              >
                <div>
                  {/* Card Media Container (Clickable to open all 10 strip photos on Strip Photo Booth) */}
                  {isStripBooth ? (
                    <button
                      type="button"
                      data-track="card-image-open-strips"
                      onClick={() => {
                        trackEvent('strip_gallery_modal_open', {
                          booth: 'Strip Photo Booth',
                          label: 'Card Photo Click',
                        });
                        onOpenStripModal();
                      }}
                      aria-label="Open Strip Photo Booth gallery showing all 10 real strip photos"
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-[#181715] border-b border-[#E2D9C8] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
                    >
                      <img
                        src={service.directSrc}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-[#121212]/20 to-transparent flex items-end justify-between p-4"
                      >
                        <span className="font-display text-xl font-semibold text-[#F6F1E7]">
                          {service.name}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#C9A25B] text-[#121212] px-2.5 py-1 rounded-md">
                          <Images className="w-3 h-3" />
                          <span>View 10 Photos</span>
                        </span>
                      </div>
                    </button>
                  ) : service.mediaType === 'video' && service.videoSrc ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212] border-b border-[#E2D9C8] flex items-center justify-center">
                      <video
                        src={service.videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={service.imageAlt}
                        className="h-full w-auto max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      {service.badge && (
                        <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C9A25B] text-[#121212] text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm">
                          {service.badge}
                        </span>
                      )}
                      <span className="pointer-events-none absolute bottom-3 right-3 px-2 py-1 rounded-md bg-[#121212]/80 backdrop-blur-sm border border-white/15 text-[#F6F1E7] text-[10px] font-medium inline-flex items-center gap-1">
                        <Film className="w-3 h-3 text-[#C9A25B]" />
                        <span>Live Clip</span>
                      </span>
                    </div>
                  ) : service.mediaType === 'spotlight' && service.externalUrl ? (
                    <a
                      href={service.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={service.externalLabel || 'Watch Glambot Reel on Instagram'}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#1C1813] via-[#121212] to-[#0B0A09] border-b border-[#C9A25B]/35 p-5 flex flex-col justify-between group/glam focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
                    >
                      <div className="flex items-center justify-between">
                        {service.badge && (
                          <span className="px-2.5 py-1 rounded-md bg-[#C9A25B] text-[#121212] text-[10px] font-bold tracking-[0.08em] uppercase">
                            {service.badge}
                          </span>
                        )}
                        <span className="text-[10px] font-medium uppercase tracking-widest text-[#C9A25B]">
                          Instagram Reel
                        </span>
                      </div>
                      <div className="flex flex-col items-center justify-center my-auto text-center">
                        <span className="w-12 h-12 rounded-full bg-[#C9A25B] text-[#121212] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/glam:scale-110">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                        <span className="font-display text-xl font-semibold text-[#F6F1E7] mt-2.5">
                          Red-Carpet Slow-Mo
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#C9A25B]">
                        <span>Watch on Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ) : service.directSrc ? (
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2D9C8] ${
                        service.containPreview
                          ? 'bg-[#121212] p-3 flex items-center justify-center'
                          : 'bg-[#181715]'
                      }`}
                    >
                      <img
                        src={service.directSrc}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={
                          service.containPreview
                            ? 'max-w-full max-h-full w-auto h-full object-contain rounded-sm shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                            : 'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]'
                        }
                      />
                      {service.badge && (
                        <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C9A25B] text-[#121212] text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm">
                          {service.badge}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181715] border-b border-[#E2D9C8]">
                      <PictureMedia
                        imageFile={service.imageFile}
                        alt={service.imageAlt}
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      {service.motionBadge ? (
                        <div className="pointer-events-none absolute bottom-3 left-3 bg-[#121212]/85 backdrop-blur-sm border border-white/15 rounded-md px-2.5 py-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F6F1E7]">
                          <Sparkles className="w-3 h-3 text-[#C9A25B] shrink-0" />
                          <span>{service.motionBadge}</span>
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/75 via-[#121212]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                        >
                          <span className="font-display text-xl font-semibold text-[#F6F1E7] translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                            {service.name}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#8A682C] mb-1.5">
                      {service.categoryLabel}
                    </p>
                    <h3 className="text-2xl font-semibold text-[#121212] mb-2 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#4A453E] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Uniform Card Footer Actions */}
                <div className="px-6 pb-6 pt-3 border-t border-[#EFE9DC] flex flex-wrap items-center justify-between gap-3">
                  {isStripBooth ? (
                    <>
                      <button
                        type="button"
                        data-track="open-10-strips-modal"
                        onClick={() => {
                          trackEvent('strip_gallery_modal_open', {
                            booth: 'Strip Photo Booth',
                            label: 'Card Footer View 10 Photos',
                          });
                          onOpenStripModal();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212] hover:bg-[#24211D] text-[#F6F1E7] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
                      >
                        <Images className="w-3.5 h-3.5 text-[#C9A25B]" />
                        <span>View All 10 Photos</span>
                      </button>

                      <button
                        type="button"
                        data-track="quote-strip-photo-booth"
                        data-booth={service.bookingValue}
                        onClick={() => {
                          trackEvent('booth_quote_cta', {
                            booth: service.bookingValue,
                            label: 'Request Quote',
                          });
                          onSelectService(service.bookingValue, 'quote-strip-photo-booth');
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121212] hover:text-[#8A682C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B] rounded"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : service.externalUrl ? (
                    <>
                      <a
                        href={service.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="service-glambot-reel"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212] hover:bg-[#24211D] text-[#F6F1E7] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Film className="w-3.5 h-3.5 text-[#C9A25B]" />
                        <span>Watch Reel</span>
                        <ExternalLink className="w-3 h-3 text-[#C9A25B]" />
                      </a>
                      <button
                        type="button"
                        data-track={`quote-${service.id}`}
                        data-booth={service.bookingValue}
                        onClick={() => {
                          trackEvent('booth_quote_cta', {
                            booth: service.bookingValue,
                            label: `Request Quote for ${service.name}`,
                          });
                          onSelectService(service.bookingValue, `quote-${service.id}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121212] group-hover:text-[#8A682C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B] rounded"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      data-track={`quote-${service.id}`}
                      data-booth={service.bookingValue}
                      onClick={() => {
                        trackEvent('booth_quote_cta', {
                          booth: service.bookingValue,
                          label: `Request Quote for ${service.name}`,
                        });
                        onSelectService(service.bookingValue, `quote-${service.id}`);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#121212] group-hover:text-[#8A682C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B] rounded"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
