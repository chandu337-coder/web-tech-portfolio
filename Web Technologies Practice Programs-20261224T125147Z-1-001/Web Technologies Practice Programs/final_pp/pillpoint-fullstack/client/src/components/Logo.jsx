export default function Logo({ showTagline = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-8 h-8 sm:w-9 sm:h-9';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-base sm:text-xl';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <div className={`${iconSize} rounded-xl bg-gradient-to-br from-teal-600 to-sky-600 flex items-center justify-center shadow-sm shrink-0`}>
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M18 4L6 9.5V17.5C6 25.1 11.1 31.8 18 33.5C24.9 31.8 30 25.1 30 17.5V9.5L18 4Z"
            fill="white"
            fillOpacity="0.16"
            stroke="white"
            strokeWidth="1.6"
          />
          <path d="M16.2 11.5H19.8V16.2H24.5V19.8H19.8V24.5H16.2V19.8H11.5V16.2H16.2V11.5Z" fill="white" />
        </svg>
      </div>
      <div className="leading-none">
        <span className={`font-heading font-extrabold tracking-tight ${titleSize} text-slate-900`}>
          PILL<span className="text-teal-600">POINT</span>
        </span>
        {showTagline && (
          <p className="text-[11px] font-medium text-slate-500 mt-0.5">
            Your Health, Just a Click Away.
          </p>
        )}
      </div>
    </div>
  );
}
