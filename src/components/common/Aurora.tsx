import { memo } from "react";

// Two continuous ribbons cross the scene at different depths.
export default memo(function Aurora() {
  return (
    <div className="atmosphere" aria-hidden>
      <svg viewBox="0 0 1500 880" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ribbon" x2="1" y2="0">
            <stop stopColor="#266cbd" />
            <stop offset=".32" stopColor="#11375a" />
            <stop offset=".56" stopColor="#33dfef" />
            <stop offset=".75" stopColor="#536cf6" />
            <stop offset="1" stopColor="#a98aff" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#ribbon)" strokeWidth=".8">
          {Array.from({ length: 42 }, (_, i) => (
            <path
              key={i}
              opacity={0.045 + 0.08 * Math.sin((i / 42) * Math.PI)}
              d={`M-10 ${615 + i * 5} C330 ${1030 - i * 7} 580 ${640 + i * 5} 905 ${527 - i * 3} S1300 ${800 - i * 9} 1520 ${355 + i * 5}`}
            />
          ))}
        </g>
        {Array.from({ length: 230 }, (_, i) => (
          <circle
            key={i}
            fill={i % 3 ? "#8dbbff" : "#78fffc"}
            cx={(i * 751.3 + i * i * 13.8) % 1500}
            cy={(i * 125.9 + i * i * 52.31) % 880}
            r={i % 10 === 0 ? 1.3 : 0.72}
            opacity={0.14 + (i % 7) * 0.07}
          />
        ))}
      </svg>
    </div>
  );
});
