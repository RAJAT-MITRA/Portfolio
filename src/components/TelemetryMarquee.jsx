import { MARQUEE_ITEMS } from '../data/portfolioData';

const TelemetryMarquee = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-[var(--border-pcb)] bg-[var(--marquee-bg)] py-4 backdrop-blur-sm select-none transition-colors duration-300">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {repeated.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8 px-6">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[var(--text)]/85 uppercase sm:text-base">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 border border-[#1E6BFF] bg-[#1E6BFF]/30 dark:border-[#38BDF8]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelemetryMarquee;
