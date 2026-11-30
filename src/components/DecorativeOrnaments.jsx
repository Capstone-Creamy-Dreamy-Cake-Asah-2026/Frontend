function PearlTrio() {
  // Matches src/assets/pearl.svg:
  // Trio of [28px (r=14), 47px (r=23.5), 28px (r=14)] with ~60.5px center-to-center spacing
  // and ~143px center-to-center gap between trios, radial gradient white -> #FFE9E9 + soft drop shadow.
  const pearlStyle = {
    background: 'radial-gradient(circle at 48% 45%, #FFFFFF 0%, #FFE9E9 100%)',
    boxShadow:
      '0 0 1px rgba(0, 0, 0, 0.1), 1px 1px 1px rgba(0, 0, 0, 0.09), 2px 2px 1px rgba(0, 0, 0, 0.05), 3px 3px 2px rgba(0, 0, 0, 0.01)',
  };

  return (
    <div className="flex items-center gap-[20px] md:gap-[23px] pr-[68px] md:pr-[115px] shrink-0">
      <span
        className="w-[20px] h-[20px] md:w-[28px] md:h-[28px] rounded-full shrink-0"
        style={pearlStyle}
      />
      <span
        className="w-[34px] h-[34px] md:w-[47px] md:h-[47px] rounded-full shrink-0"
        style={pearlStyle}
      />
      <span
        className="w-[20px] h-[20px] md:w-[28px] md:h-[28px] rounded-full shrink-0"
        style={pearlStyle}
      />
    </div>
  );
}

export function DottedRibbon({
  angle = -5.644,
  direction = 'left',
  outerBg,
  bottomBg,
  className = '',
}) {
  const animClass = direction === 'right' ? 'animate-ribbon-right' : 'animate-ribbon-left';

  return (
    <div
      className={`relative w-full overflow-hidden py-14 md:py-[76px] select-none pointer-events-none ${className}`}
      style={outerBg ? { backgroundColor: outerBg } : undefined}
      aria-hidden="true"
    >
      <div
        className="relative w-[124%] -ml-[12%]"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        {/* Optional angled bottom fill rotating identically with the ribbon */}
        {bottomBg && (
          <div
            className="absolute inset-x-0 top-full h-60"
            style={{ backgroundColor: bottomBg }}
          />
        )}

        {/* 67px burgundy ribbon bar matching pearl.svg with infinitely scrolling pearl trios */}
        <div className="w-full h-[50px] md:h-[67px] bg-[#7E2F36] overflow-hidden flex items-center">
          <div className={`flex items-center w-max ${animClass}`}>
            {Array.from({ length: 16 }).map((_, idx) => (
              <PearlTrio key={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TopPriceWave() {
  return (
    <div className="w-full overflow-hidden leading-none bg-[#FFE9E9]" aria-hidden="true">
      {/* Exact top wave path from src/assets/cream.svg (1440px), with extra top headroom (-24) */}
      <svg
        viewBox="0 -24 1440 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[90px] sm:h-[140px] md:h-[195px] block"
        preserveAspectRatio="none"
      >
        <path
          d="M1440 220V195.889C1440 195.889 1370.83 217.562 1313.69 206.725C1256.55 195.889 1265.07 167.15 1224.98 129.93C1194.62 101.754 1141.57 93.3075 1107.69 117.68C1067.09 146.891 1045.25 165.764 1007.45 179.87C942.008 204.288 875.311 195.889 838.037 167.15C807.684 143.747 768.112 103.887 734.285 73.3929C673.136 18.2696 585.924 15.9139 521.768 42.7688C471.669 63.7396 427.038 117.68 392.955 146.891C351.65 182.291 248.899 204.97 200.487 106.373C173.422 51.2493 140.076 14.9497 106.759 4.60647C52.1267 -12.3545 0 22.9809 0 22.9809V220H1440Z"
          fill="#D94F5C"
        />
      </svg>
    </div>
  );
}

export function TriangleArrow({ direction = 'right', className = 'w-[24px] h-[24px]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className} ${direction === 'left' ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="M7.5 4.8v14.4L19.2 12 7.5 4.8z" />
    </svg>
  );
}
