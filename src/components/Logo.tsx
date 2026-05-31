export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white shrink-0">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.15" />
        <path d="M16 2L16 30" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.4" />
        <path d="M7 20L12 11L16 16L20 11L25 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[22px] tracking-[0.15em] font-bold text-white leading-none mt-0.5">
        MERIDIAN
      </span>
    </div>
  );
}
