import { MapPin, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/palvitData';

export function AboutSeoSection() {
  const highlights = [
    {
      title: 'Cinematic Motion Booths',
      detail: 'Glambot slow-motion robotic arm and 360° Photo Booth setups built for sangeets, galas, and launches.',
    },
    {
      title: 'Tactile Instant Keepsakes',
      detail: 'Fridge Magnet Booth prints, Acrylic Magnetic Strips, Instax Camera displays, and classic 2×6 strips.',
    },
    {
      title: 'Branded Digital Artistry',
      detail: 'Custom AI Art watercolor prints, Magic Mirror touchscreens, Selfie booths, and live Digital Caricature.',
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-palvit-heading"
      className="py-20 md:py-24 bg-[#181715] text-[#F6F1E7] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#C9A25B]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Palvit Photobooth</span>
          </div>

          <h2
            id="about-palvit-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F6F1E7] leading-tight text-balance"
          >
            Best Photo Booth in Mumbai, Pune &amp; Goa
          </h2>

          <p className="text-sm sm:text-base text-[#F6F1E7]/80 leading-relaxed">
            Trusted by planners, couples, and leading brands as a choice for the{' '}
            <strong className="font-semibold text-[#F6F1E7]">Best Photographer in Mumbai</strong>{' '}
            and premier{' '}
            <strong className="font-semibold text-[#F6F1E7]">
              Wedding &amp; Corporate Photo Booth Rental in Mumbai
            </strong>
            , Palvit Photobooth brings studio-grade lighting, attentive hosts, and heirloom keepsakes to every venue across {BUSINESS_INFO.regions}.
          </p>

          <p className="text-sm sm:text-base text-[#F6F1E7]/72 leading-relaxed">
            Whether you are hosting an intimate cocktail evening, a multi-day destination wedding, or a high-energy brand activation, our lineup spans Glambot, 360° Booth, AI Art Prints, Fridge Magnets, Instax Camera experiences, and thick Acrylic Magnetic Strips—each custom-designed to match your celebration palette and delivered with seamless on-site setup.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#C9A25B]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Mumbai · Navi Mumbai · Thane</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Pune · Lonavala</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>North &amp; South Goa</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[#121212] border border-white/10 p-5 sm:p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-[#F6F1E7]">
                {item.title}
              </h3>
              <p className="text-sm text-[#F6F1E7]/72 leading-relaxed mt-1.5">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
