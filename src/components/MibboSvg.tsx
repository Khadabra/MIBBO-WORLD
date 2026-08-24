import React from 'react';

interface MibboSvgProps {
  className?: string;
  isInteractive?: boolean;
  isPoked?: boolean;
  reactionIndex?: number;
}

export const MibboSvg: React.FC<MibboSvgProps> = ({
  className = "w-full h-full",
  isInteractive = false,
  isPoked = false,
  reactionIndex = 0,
}) => {
  // Variations based on deadpan reaction index (0 to 7)
  const getReactionStyle = (idx: number) => {
    switch (idx % 8) {
      case 1: // "okay." -> subtle look to right, tiny head tilt
        return {
          leftEye: { cx: 107, cy: 100, r: 6 },
          rightEye: { cx: 149, cy: 100, r: 6 },
          mouth: { x1: 119, y1: 116, x2: 131, y2: 116 },
          headTransform: 'rotate(2deg) translate(1px, 0px)',
          blushOpacity: 0,
        };
      case 2: // "noted." -> subtle look to left, tiny head lean
        return {
          leftEye: { cx: 97, cy: 100, r: 6 },
          rightEye: { cx: 139, cy: 100, r: 6 },
          mouth: { x1: 115, y1: 116, x2: 127, y2: 116 },
          headTransform: 'rotate(-2deg) translate(-1px, 0px)',
          blushOpacity: 0,
        };
      case 3: // "probably fine." -> looking up at the sky, chin raised
        return {
          leftEye: { cx: 102, cy: 95, r: 6 },
          rightEye: { cx: 144, cy: 95, r: 6 },
          mouth: { x1: 117, y1: 115, x2: 129, y2: 115 },
          headTransform: 'translate(0px, -2px)',
          blushOpacity: 0.2,
        };
      case 4: // "unfortunate." -> looking slightly down, slight dip
        return {
          leftEye: { cx: 102, cy: 105, r: 6 },
          rightEye: { cx: 144, cy: 105, r: 6 },
          mouth: { x1: 117, y1: 118, x2: 129, y2: 118 },
          headTransform: 'translate(0px, 2px)',
          blushOpacity: 0,
        };
      case 5: // "interesting." -> curious asymmetrical gaze, head tilt
        return {
          leftEye: { cx: 101, cy: 97, r: 6.5 },
          rightEye: { cx: 145, cy: 101, r: 5.5 },
          mouth: { x1: 118, y1: 115, x2: 128, y2: 115 },
          headTransform: 'rotate(3deg) translate(2px, -1px)',
          blushOpacity: 0,
        };
      case 6: // "alright." -> gentle squint / relaxed eyes
        return {
          leftEye: { cx: 102, cy: 100, r: 5 },
          rightEye: { cx: 144, cy: 100, r: 5 },
          mouth: { x1: 116, y1: 116, x2: 130, y2: 116 },
          headTransform: 'translate(0px, 1px)',
          blushOpacity: 0.15,
        };
      case 7: // "that happened." -> wide neutral stare
        return {
          leftEye: { cx: 99, cy: 100, r: 7 },
          rightEye: { cx: 147, cy: 100, r: 7 },
          mouth: { x1: 119, y1: 117, x2: 127, y2: 117 },
          headTransform: 'scale(1.02)',
          blushOpacity: 0,
        };
      case 0: // "we move." -> classic centered deadpan
      default:
        return {
          leftEye: { cx: 102, cy: 100, r: 6 },
          rightEye: { cx: 144, cy: 100, r: 6 },
          mouth: { x1: 117, y1: 116, x2: 129, y2: 116 },
          headTransform: 'rotate(0deg)',
          blushOpacity: 0,
        };
    }
  };

  const style = getReactionStyle(reactionIndex);

  return (
    <div
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${
        isPoked ? 'scale-95 translate-y-1' : 'hover:scale-[1.01]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none transition-all duration-300"
        role={isInteractive ? 'img' : undefined}
        aria-label={isInteractive ? 'MIBBO character illustration' : undefined}
        aria-hidden={!isInteractive}
      >
        {/* Soft shadow on floor */}
        <ellipse
          cx="120"
          cy="218"
          rx={isPoked ? "48" : "54"}
          ry="7"
          fill="#1c251f"
          fillOpacity="0.08"
          className="transition-all duration-300"
        />

        {/* Stubby Left Leg */}
        <path
          d="M92 180 L92 208 C92 212 104 212 104 208 L104 180 Z"
          fill="#8ca699"
          stroke="#1c251f"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Stubby Right Leg */}
        <path
          d="M136 180 L136 208 C136 212 148 212 148 208 L148 180 Z"
          fill="#8ca699"
          stroke="#1c251f"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Tiny Body with subtle shaded underside */}
        <path
          d="M84 150 C84 186 156 186 156 150 Z"
          fill="#8ca699"
          stroke="#1c251f"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Head and Expression Group with Dynamic Reaction Transform */}
        <g
          style={{
            transform: style.headTransform,
            transformOrigin: '120px 140px',
            transition: 'transform 0.25s cubic-bezier(0.2, 0, 0, 1)',
          }}
        >
          {/* Large Irregular Blob Head Base Shape */}
          <path
            d="M52 110 C42 68 84 38 122 36 C162 34 196 62 192 104 C188 142 160 162 120 162 C78 162 58 144 52 110 Z"
            fill="#9bb5a7"
            stroke="#1c251f"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />

          {/* Subtle interior shading highlight */}
          <path
            d="M74 62 C100 48 138 48 166 68 C144 54 102 52 74 62 Z"
            fill="#adcbba"
            fillOpacity="0.45"
          />

          {/* Subtle deadpan cheek tint when relaxed */}
          <ellipse
            cx="80"
            cy="114"
            rx="8"
            ry="4"
            fill="#7a9688"
            fillOpacity={style.blushOpacity}
            className="transition-opacity duration-300"
          />
          <ellipse
            cx="160"
            cy="114"
            rx="8"
            ry="4"
            fill="#7a9688"
            fillOpacity={style.blushOpacity}
            className="transition-opacity duration-300"
          />

          {/* Dynamic Dot Eyes that react to each state */}
          <g className="transition-all duration-200">
            <circle
              cx={style.leftEye.cx}
              cy={style.leftEye.cy}
              r={style.leftEye.r}
              fill="#1c251f"
              className="transition-all duration-200"
            />
            <circle
              cx={style.rightEye.cx}
              cy={style.rightEye.cy}
              r={style.rightEye.r}
              fill="#1c251f"
              className="transition-all duration-200"
            />
          </g>

          {/* Dynamic Tiny Straight Deadpan Mouth */}
          <line
            x1={style.mouth.x1}
            y1={style.mouth.y1}
            x2={style.mouth.x2}
            y2={style.mouth.y2}
            stroke="#1c251f"
            strokeWidth="5"
            strokeLinecap="round"
            className="transition-all duration-200"
          />
        </g>
      </svg>
      {isInteractive && (
        <span className="sr-only">Interactive MIBBO</span>
      )}
    </div>
  );
};
