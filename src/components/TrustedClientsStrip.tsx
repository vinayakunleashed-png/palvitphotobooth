import { TRUSTED_CLIENTS } from '../data/palvitData';

/**
 * Unboxed typographic client credibility strip featuring real corporate and
 * broadcast clients shown in Palvit Photobooth's branded event prints.
 */
export function TrustedClientsStrip() {
  return (
    <section
      aria-label="Trusted corporate and event clients"
      className="bg-[#FFFDF8] text-[#121212] border-b border-[#E2D9C8] py-7 sm:py-8"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682C] shrink-0 whitespace-nowrap">
          Trusted By
        </p>

        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2.5">
          {TRUSTED_CLIENTS.map((client, idx) => (
            <span
              key={client}
              className="inline-flex items-center gap-4 sm:gap-6 whitespace-nowrap"
            >
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1C18]">
                {client}
              </span>
              {idx < TRUSTED_CLIENTS.length - 1 && (
                <span aria-hidden="true" className="text-[#C9A25B] text-base">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
