import { MARQUEE_ITEMS } from '../data/portfolioData';

const TelemetryMarquee = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-[#1E6BFF]/20 bg-[#080B13]/85 py-4 backdrop-blur-sm select-none">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {repeated.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8 px-6">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F8FAFC]/80 uppercase sm:text-base">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 border border-[#38BDF8] bg-[#1E6BFF]/40"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelemetryMarquee;
