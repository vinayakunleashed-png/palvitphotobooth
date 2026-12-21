import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Expand,
  ExternalLink,
  Film,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  INSTAX_SHOWCASE_ITEMS,
  MAGNETIC_STRIP_VIDEOS,
  type InstaxShowcaseItem,
} from '../data/palvitData';
import { trackEvent } from '../utils/tracking';

interface FeaturedExperiencesSectionProps {
  onSelectService: (serviceName: string, sourceTrack?: string) => void;
}

interface LuxuryVideoCardProps {
  src: string;
  label: string;
  badge?: string;
  title: string;
  caption: string;
  glow?: boolean;
  maxWidthClass?: string;
}

function LuxuryVideoCard({
  src,
  label,
  badge,
  title,
  caption,
  glow = false,
  maxWidthClass = 'max-w-[340px]',
}: LuxuryVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <div
      className={`group relative w-full ${maxWidthClass} mx-auto rounded-2xl overflow-hidden bg-[#0E0D0B] border transition-all duration-500 ${
        glow
          ? 'border-[#C9A25B]/45 shadow-[0_0_40px_rgba(201,162,91,0.16)] hover:border-[#C9A25B]/80 hover:shadow-[0_0_52px_rgba(201,162,91,0.28)]'
          : 'border-white/15 hover:border-[#C9A25B]/60 shadow-2xl'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={togglePlay}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlay();
          }
        }}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title} video`}
        className="relative aspect-[9/16] w-full overflow-hidden bg-[#0E0D0B] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Top-left subtle label */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
          {badge && (
            <span className="px-2.5 py-1 rounded-md bg-[#C9A25B] text-[#121212] text-[10px] font-bold tracking-[0.1em] uppercase shadow-sm">
              {badge}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-md bg-[#121212]/75 backdrop-blur-sm border border-white/15 text-[#F6F1E7] text-[10px] font-medium tracking-wide uppercase">
            {label}
          </span>
        </div>

        {/* Top-right play/mute controls */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? `Unmute ${title} video` : `Mute ${title} video`}
            className="w-8 h-8 rounded-full bg-[#121212]/75 hover:bg-[#C9A25B] text-[#F6F1E7] hover:text-[#121212] backdrop-blur-sm border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-[#121212]/75 text-[#F6F1E7] backdrop-blur-sm border border-white/20 flex items-center justify-center"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </span>
        </div>

        {/* Center paused indicator */}
        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 bg-[#121212]/35 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-[#C9A25B] text-[#121212] flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </span>
          </div>
        )}

        {/* Bottom caption gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/60 to-transparent p-5 pt-16">
          <h4 className="font-display text-2xl font-semibold text-[#F6F1E7] leading-tight">
            {title}
          </h4>
          <p className="text-xs text-[#F6F1E7]/80 mt-1.5 leading-relaxed">{caption}</p>
        </div>
      </div>
    </div>
  );
}

export function FeaturedExperiencesSection({
  onSelectService,
}: FeaturedExperiencesSectionProps) {
  const [lightboxItem, setLightboxItem] = useState<InstaxShowcaseItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="featured-experiences"
      className="py-20 md:py-28 bg-[#121212] text-[#F6F1E7] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 space-y-20 md:space-y-24">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C9A25B] mb-2.5">
              Signature Additions · Live Keepsakes &amp; Motion
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F6F1E7] text-balance">
              New Featured Experiences
            </h2>
          </div>
          <p className="text-sm text-[#F6F1E7]/70 max-w-sm leading-relaxed">
            Press-sealed fridge magnets, retro Instax instant prints, thick acrylic magnetic strips, and cinematic Glambot slow-motion reels—crafted for luxury weddings and corporate events.
          </p>
        </div>

        {/* a) Fridge Magnet Booth (1 Vertical 9:16 Video) */}
        <div
          id="featured-fridge-magnet"
          className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center border-t border-white/10 pt-14 scroll-mt-24"
        >
          <div className="lg:col-span-5 order-2 lg:order-1">
            <LuxuryVideoCard
              src="/videos/fridge-magnet-booth-press.mp4"
              label="Live Press · 9:16"
              badge="NEW"
              title="Fridge Magnet Booth"
              caption="Instant Custom Fridge Magnet Prints — Press-sealed keepsakes your guests take home."
              glow
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C9A25B]">
              <span className="px-2 py-0.5 rounded bg-[#C9A25B] text-[#121212] text-[10px]">
                NEW
              </span>
              <span>01 · Tactile Souvenir Station</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-semibold text-[#F6F1E7] leading-tight">
              Fridge Magnet Booth
            </h3>

            <p className="text-base text-[#F6F1E7]/80 leading-relaxed max-w-xl">
              Instant Custom Fridge Magnet Prints — Press-sealed keepsakes your guests take home. Watch our live press station cut, crimp, and seal vivid portrait prints into durable keepsake magnets in seconds.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 max-w-xl text-sm text-[#F6F1E7]/75">
              <div className="border-l-2 border-[#C9A25B] pl-3.5">
                <p className="font-medium text-[#F6F1E7]">Custom Event Backing</p>
                <p className="text-xs mt-0.5 text-[#F6F1E7]/65">
                  Branded frames, couple monograms, and company logos pressed edge-to-edge.
                </p>
              </div>
              <div className="border-l-2 border-[#C9A25B]/60 pl-3.5">
                <p className="font-medium text-[#F6F1E7]">Built to Last Years</p>
                <p className="text-xs mt-0.5 text-[#F6F1E7]/65">
                  Scratch-resistant clear shield laminated over crisp photo-lab prints.
                </p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-track="featured-quote-fridge-magnet"
                onClick={() => {
                  trackEvent('booth_quote_cta', { booth: 'Fridge Magnet Booth' });
                  onSelectService('Fridge Magnet Booth', 'featured-fridge-magnet');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book Fridge Magnet Booth</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* b) Instax Instant Camera Experience (4 Photos) */}
        <div
          id="featured-instax"
          className="space-y-8 border-t border-white/10 pt-14 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C9A25B]">
                <span className="px-2 py-0.5 rounded bg-[#C9A25B] text-[#121212] text-[10px]">
                  WEDDING HIT
                </span>
                <span>02 · Analog Instant Photography</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-semibold text-[#F6F1E7] leading-tight">
                Instax Instant Camera Experience
              </h3>
              <p className="text-sm sm:text-base text-[#F6F1E7]/75 leading-relaxed">
                Warm retro Polaroid and Instax prints styled beside bespoke hanging display stands—perfect for wedding welcome lounges, VIP private soirées, and milestone family gatherings.
              </p>
            </div>

            <button
              type="button"
              data-track="featured-quote-instax"
              onClick={() => {
                trackEvent('booth_quote_cta', { booth: 'Instax Camera Booth' });
                onSelectService('Instax Camera Booth', 'featured-instax');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-[#C9A25B] text-[#F6F1E7] hover:text-[#121212] border border-white/20 hover:border-[#C9A25B] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Book Instax Camera Booth</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {INSTAX_SHOWCASE_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative flex flex-col text-left rounded-2xl overflow-hidden bg-[#1A1916] border border-white/12 hover:border-[#C9A25B]/70 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
              >
                <div
                  className={`relative w-full aspect-[3/4] overflow-hidden ${
                    item.contain ? 'bg-[#0E0D0B] p-2.5 flex items-center justify-center' : 'bg-[#0E0D0B]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={
                      item.contain
                        ? 'max-w-full max-h-full w-auto h-auto object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]'
                        : 'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]'
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#121212]/75 backdrop-blur-sm border border-white/15 flex items-center justify-center text-[#F6F1E7] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between border-t border-white/10">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#C9A25B]">
                    {item.label}
                  </p>
                  <p className="font-display text-xl font-semibold text-[#F6F1E7] mt-1 leading-snug">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* c) Acrylic Strip Booth with Magnet (2 Side-by-Side 9:16 Videos — Featured Showcase) */}
        <div
          id="featured-acrylic-strips"
          className="space-y-10 border-t border-white/10 pt-14 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C9A25B]">
                <span className="px-2 py-0.5 rounded bg-[#C9A25B] text-[#121212] text-[10px]">
                  FEATURED SHOWCASE
                </span>
                <span>03 · Thick Acrylic Magnetic Strips</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-semibold text-[#F6F1E7] leading-tight">
                Acrylic Strip Booth with Magnet
              </h3>
              <p className="text-sm sm:text-base text-[#F6F1E7]/75 leading-relaxed">
                Premium thick crystal-clear acrylic photo strips embedded with sleek rear magnets—custom-branded for standout corporate summits and unforgettable luxury weddings.
              </p>
            </div>

            <button
              type="button"
              data-track="featured-quote-acrylic-strips"
              onClick={() => {
                trackEvent('booth_quote_cta', { booth: 'Acrylic Magnetic Strip Booth' });
                onSelectService('Acrylic Magnetic Strip Booth', 'featured-acrylic-strips');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <span>Book Acrylic Strip Booth</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {MAGNETIC_STRIP_VIDEOS.map((vid) => (
              <div key={vid.id} className="space-y-4">
                <LuxuryVideoCard
                  src={vid.videoSrc}
                  label={vid.editionLabel}
                  badge={vid.badge}
                  title={vid.title}
                  caption={vid.subtitle}
                  glow
                  maxWidthClass="max-w-[360px]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* d) Glambot (Dark-Luxury Instagram Reel Spotlight Card) */}
        <div
          id="featured-glambot"
          className="border-t border-white/10 pt-14 scroll-mt-24"
        >
          <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B1813] via-[#121212] to-[#0C0B0A] border border-[#C9A25B]/45 p-7 sm:p-10 lg:p-12 shadow-[0_0_60px_rgba(201,162,91,0.12)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-[#C9A25B]/12 blur-3xl"
            />
            <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#C9A25B]">
                  <span className="px-2.5 py-1 rounded bg-[#C9A25B] text-[#121212] text-[10px]">
                    VIP EXPERIENCE
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>04 · High-Speed Cinema Arm</span>
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F6F1E7] leading-tight">
                  Glambot Red-Carpet Slow Motion
                </h3>

                <p className="text-sm sm:text-base text-[#F6F1E7]/78 leading-relaxed max-w-2xl">
                  Bring award-show cinematography straight to your wedding reception, sangeet night, or brand launch. Our precision high-speed camera arm captures crisp, ultra-smooth slow-motion glam reels ready to share instantly.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.glambotReelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="glambot_instagram_reel_cta"
                    onClick={() =>
                      trackEvent('glambot_reel_click', {
                        destination: BUSINESS_INFO.glambotReelUrl,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shadow-lg"
                  >
                    <Film className="w-4 h-4" />
                    <span>Watch Glambot Reel on Instagram</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    data-track="featured-quote-glambot"
                    onClick={() => {
                      trackEvent('booth_quote_cta', { booth: 'Glambot' });
                      onSelectService('Glambot', 'featured-glambot');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/20 text-[#F6F1E7] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Reserve Glambot</span>
                    <ArrowRight className="w-4 h-4 text-[#C9A25B]" />
                  </button>
                </div>
              </div>

              {/* Minimal Luxury Reel Frame Emblem */}
              <div className="lg:col-span-4">
                <a
                  href={BUSINESS_INFO.glambotReelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Glambot Reel on Instagram"
                  className="group flex flex-col justify-between aspect-[4/5] max-w-[280px] mx-auto rounded-2xl bg-[#0B0A09] border border-[#C9A25B]/45 hover:border-[#C9A25B] p-6 transition-all"
                >
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#C9A25B] uppercase tracking-wider">
                    <span>Glambot Reel</span>
                    <span>High-Speed</span>
                  </div>

                  <div className="flex flex-col items-center justify-center my-auto text-center">
                    <span className="w-16 h-16 rounded-full bg-[#C9A25B] text-[#121212] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                    <p className="font-display text-2xl font-semibold text-[#F6F1E7] mt-5">
                      Signature Glam Shot
                    </p>
                    <p className="text-xs text-[#F6F1E7]/65 mt-1">
                      Tap to open reel on Instagram
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#F6F1E7]/75">
                    <span>Mumbai · Pune · Goa</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9A25B]" />
                  </div>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Instax Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#121212]/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between gap-4 text-[#F6F1E7]"
          >
            <div>
              <p className="text-xs font-medium text-[#C9A25B]">{lightboxItem.label}</p>
              <p className="font-display text-2xl font-semibold">{lightboxItem.title}</p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close Instax photo viewer"
              className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F6F1E7] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center my-4 max-h-[76vh]"
          >
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="max-h-[76vh] w-auto max-w-full object-contain rounded-xl border border-white/10"
            />
          </div>
          <p className="text-xs text-[#F6F1E7]/65 text-center max-w-2xl">{lightboxItem.alt}</p>
        </div>
      )}
    </section>
  );
}
