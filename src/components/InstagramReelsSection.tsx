import { ArrowRight, ExternalLink, Film, Instagram, Play } from 'lucide-react';
import { BUSINESS_INFO } from '../data/palvitData';
import { trackEvent, withUtmParams } from '../utils/tracking';

interface InstagramReelsSectionProps {
  onSelectService: (serviceName: string, sourceTrack?: string) => void;
}

export function InstagramReelsSection({ onSelectService }: InstagramReelsSectionProps) {
  const trackedReelUrl = withUtmParams(
    BUSINESS_INFO.instagramReelUrl,
    'reel_showcase',
    'watch_reel_cta',
  );
  const trackedProfileUrl = withUtmParams(
    BUSINESS_INFO.instagramUrl,
    'profile_follow',
    'reels_section_card',
  );

  return (
    <section
      id="reels"
      className="py-20 md:py-28 bg-[#121212] text-[#F6F1E7] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C9A25B] mb-2.5">
              Instagram &amp; Live Reels
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F6F1E7] text-balance">
              See Our Booths in Action Across Live Events
            </h2>
          </div>

          <p className="text-sm text-[#F6F1E7]/70 max-w-sm leading-relaxed">
            Follow our latest setups, behind-the-scenes lighting rigs, and real celebration reels straight from Mumbai, Pune, and Goa venues.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* High-Contrast Featured Reel Card ("See It In Action") */}
          <article className="lg:col-span-7 bg-[#1A1916] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="grid sm:grid-cols-12 gap-6 items-center">
              {/* Vertical 9:16 Stylized Reel Frame */}
              <a
                href={trackedReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="instagram_reel_preview_card"
                data-destination="instagram_reel"
                onClick={() =>
                  trackEvent('instagram_reel_click', {
                    label: 'See It In Action Preview Card',
                    destination: trackedReelUrl,
                  })
                }
                aria-label="Watch featured Instagram Reel on Palvit Photobooth"
                className="sm:col-span-5 group relative aspect-[9/14] max-h-[310px] w-full rounded-xl bg-gradient-to-b from-[#25221C] via-[#171512] to-[#0E0D0B] border border-[#C9A25B]/35 hover:border-[#C9A25B] p-5 flex flex-col justify-between overflow-hidden transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-medium text-[#C9A25B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" />
                    <span>Featured Reel</span>
                  </span>
                  <span>9:16</span>
                </div>

                <div className="flex flex-col items-center justify-center my-auto py-4">
                  <span className="w-14 h-14 rounded-full bg-[#C9A25B] text-[#121212] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                  <span className="mt-3 text-xs font-medium text-[#F6F1E7]/90">
                    Tap to Play on Instagram
                  </span>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-3">
                  <p className="text-xs font-semibold text-[#F6F1E7] truncate">
                    {BUSINESS_INFO.instagramHandle}
                  </p>
                  <p className="text-[11px] text-[#F6F1E7]/65 truncate">
                    Live Event Energy &amp; Print Strips
                  </p>
                </div>
              </a>

              {/* Reel Editorial Details */}
              <div className="sm:col-span-7 space-y-4">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C9A25B]">
                  See It In Action
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#F6F1E7] leading-tight">
                  Watch How Guests Experience the Booth Live
                </h3>
                <p className="text-sm text-[#F6F1E7]/75 leading-relaxed">
                  Step inside an actual celebration setup—from studio softbox prep and prop tables to rapid-fire 4-pose sessions and instant 2×6 strip prints in guests&apos; hands.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={trackedReelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="instagram_reel_watch"
                    data-destination="instagram_reel"
                    onClick={() =>
                      trackEvent('instagram_reel_click', {
                        label: 'Watch Reel on Instagram',
                        destination: trackedReelUrl,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C9A25B] hover:bg-[#D7B36E] text-[#121212] text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E7]"
                  >
                    <span>Watch Reel on Instagram</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    data-track="reel-quote-booth"
                    data-booth="Strip Photo Booth"
                    onClick={() => {
                      trackEvent('reel_section_quote', { booth: 'Strip Photo Booth' });
                      onSelectService('Strip Photo Booth', 'reel-quote-booth');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#F6F1E7]/85 hover:text-[#C9A25B] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Book Similar Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Dedicated Profile Follow Card */}
          <aside className="lg:col-span-5 bg-[#FFFDF8] text-[#121212] border border-[#E2D9C8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#121212] text-[#C9A25B] flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-[#8A682C]">
                  Daily Dispatches
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#121212]">
                  {BUSINESS_INFO.instagramHandle}
                </h3>
                <p className="text-sm text-[#4A453E] leading-relaxed mt-2">
                  Browse fresh weekly wedding monograms, custom brand activations, and behind-the-scenes booth setups straight from our crew.
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-[#E2D9C8] text-xs sm:text-sm text-[#2B2723]">
                <li>· Custom couple strip borders &amp; typography ideas</li>
                <li>· Corporate step-and-repeat &amp; gala highlights</li>
                <li>· Live 360°, Magic Mirror &amp; Light Painting clips</li>
              </ul>
            </div>

            <a
              href={trackedProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="instagram_profile_follow"
              data-destination="instagram_profile"
              onClick={() =>
                trackEvent('instagram_profile_click', {
                  label: 'Follow on Instagram',
                  destination: trackedProfileUrl,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#121212] hover:bg-[#24211D] text-[#F6F1E7] text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A25B]"
            >
              <Instagram className="w-4 h-4 text-[#C9A25B]" />
              <span>Follow {BUSINESS_INFO.instagramHandle}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C9A25B]" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
