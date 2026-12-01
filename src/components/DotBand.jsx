// Pita titik-titik miring, digambar dengan SVG (tidak perlu file gambar)
const groups = Array.from({ length: 12 }, (_, i) => i * 264.4 - 264)

export default function DotBand({ down = false, topColor = 'transparent', bottomColor = 'transparent', className = '' }) {
  const [left, right] = down ? [0, 148] : [148, 0]
  return (
    <div className={`pointer-events-none relative h-[100px] md:h-auto md:aspect-[1440/215] ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 size-full" viewBox="0 0 1440 215" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="dot">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#ffe9e9" />
          </radialGradient>
        </defs>
        <path d={`M0 0H1440V${right}L0 ${left}Z`} fill={topColor} />
        <path d={`M0 ${left + 66}L1440 ${right + 66}V215H0Z`} fill={bottomColor} />
        <g transform={`translate(0 ${left}) rotate(${down ? 5.87 : -5.87})`}>
          <rect x="-40" width="1540" height="67" fill="#7e2f36" />
          <g className={down ? 'pearl-run pearl-run-right' : 'pearl-run pearl-run-left'}>
            {groups.map((x) => (
              <g key={x} fill="url(#dot)" transform={`translate(${x} 10)`}>
                <circle cx="22" cy="24" r="14" />
                <circle cx="82" cy="23.5" r="23.5" />
                <circle cx="143" cy="24" r="14" />
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
