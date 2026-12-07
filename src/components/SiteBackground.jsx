import { useId, useMemo } from "react";

/**
 * Generates an organic, diagonally rotated comic halftone dot grid
 * anchored to a specific corner of a 500x500 SVG viewBox.
 */
function buildHalftoneDots({
  corner,
  step = 13,
  maxRadius = 4.6,
  angleDeg = -40,
  reach = 370,
  bandOffset = 0,
  seed = 1,
}) {
  const dots = [];
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // Sample across a slightly oversized rotated lattice so corners stay filled
  for (let gx = -420; gx <= 880; gx += step) {
    for (let gy = -420; gy <= 880; gy += step) {
      const x = gx * cos - gy * sin + 250;
      const y = gx * sin + gy * cos + 250;

      if (x < -12 || x > 512 || y < -12 || y > 512) continue;

      // Diagonal distance from the target corner into the canvas
      let diagDist = 0;
      let cross = 0;
      if (corner === "top-left") {
        diagDist = (x + y) * 0.7071;
        cross = x - y;
      } else if (corner === "top-right") {
        diagDist = (500 - x + y) * 0.7071;
        cross = x + y;
      } else if (corner === "bottom-left") {
        diagDist = (x + (500 - y)) * 0.7071;
        cross = x + y;
      } else if (corner === "bottom-right") {
        diagDist = (500 - x + (500 - y)) * 0.7071;
        cross = x - y;
      }

      // Organic painterly wave along the diagonal edge
      const wave =
        Math.sin(cross * 0.018 + seed * 1.7) * 34 +
        Math.cos(cross * 0.043 - seed * 0.9) * 16;

      const effectiveDist = diagDist + wave - bandOffset;
      if (effectiveDist < 0 || effectiveDist > reach) continue;

      const norm = 1 - effectiveDist / reach;
      // Smooth cubic falloff so dots taper delicately to pinpoints
      const radius = maxRadius * Math.pow(norm, 1.35);
      if (radius < 0.55) continue;

      const opacity = Math.min(0.62, 0.14 + Math.pow(norm, 1.15) * 0.5);
      dots.push({
        cx: Number(x.toFixed(1)),
        cy: Number(y.toFixed(1)),
        r: Number(radius.toFixed(2)),
        opacity: Number(opacity.toFixed(2)),
      });
    }
  }

  return dots;
}

/**
 * Crisp 4-pointed sparkle star path centered at (cx, cy).
 */
function FourPointStar({ cx, cy, outer = 28, inner = 5.5, fill, opacity = 0.75 }) {
  const d = [
    `M ${cx} ${cy - outer}`,
    `Q ${cx + inner * 0.45} ${cy - inner * 0.45} ${cx + outer} ${cy}`,
    `Q ${cx + inner * 0.45} ${cy + inner * 0.45} ${cx} ${cy + outer}`,
    `Q ${cx - inner * 0.45} ${cy + inner * 0.45} ${cx - outer} ${cy}`,
    `Q ${cx - inner * 0.45} ${cy - inner * 0.45} ${cx} ${cy - outer}`,
    "Z",
  ].join(" ");

  return <path d={d} fill={fill} fillOpacity={opacity} />;
}

export default function SiteBackground() {
  const uid = useId().replace(/:/g, "");
  const grainId = `site-bg-grain-${uid}`;
  const softBlurId = `site-bg-soft-${uid}`;

  const halftones = useMemo(() => {
    return {
      topLeft: buildHalftoneDots({
        corner: "top-left",
        reach: 345,
        maxRadius: 4.5,
        seed: 1.2,
      }),
      topRight: buildHalftoneDots({
        corner: "top-right",
        reach: 325,
        maxRadius: 4.1,
        seed: 2.8,
      }),
      bottomLeft: buildHalftoneDots({
        corner: "bottom-left",
        reach: 335,
        maxRadius: 4.3,
        seed: 4.1,
      }),
      bottomRight: buildHalftoneDots({
        corner: "bottom-right",
        reach: 350,
        maxRadius: 4.6,
        seed: 5.6,
      }),
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      style={{
        backgroundColor: "#fcf5fc",
        backgroundImage: [
          // Luminous warm-white / blush center corridor for clean text contrast
          "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(255, 250, 253, 0.96) 0%, rgba(255, 246, 252, 0.72) 52%, rgba(255, 246, 252, 0) 84%)",
          // Top-left lavender-violet into sakura pink glow
          "radial-gradient(circle at 6% 4%, rgba(182, 132, 255, 0.68) 0%, rgba(255, 166, 226, 0.44) 32%, rgba(255, 198, 236, 0) 62%)",
          // Upper-right periwinkle-lavender wash
          "radial-gradient(circle at 96% 8%, rgba(168, 178, 255, 0.58) 0%, rgba(196, 214, 255, 0.34) 30%, rgba(214, 224, 255, 0) 58%)",
          // Lower-left sky / periwinkle blue glow
          "radial-gradient(circle at 4% 78%, rgba(162, 202, 255, 0.62) 0%, rgba(198, 216, 255, 0.36) 28%, rgba(212, 224, 255, 0) 56%)",
          // Bottom-left corner lilac-pink accent
          "radial-gradient(circle at 12% 98%, rgba(226, 152, 255, 0.56) 0%, rgba(255, 178, 232, 0.28) 28%, rgba(255, 194, 238, 0) 54%)",
          // Bottom-right sakura pink into lavender-purple glow
          "radial-gradient(circle at 95% 94%, rgba(188, 134, 255, 0.64) 0%, rgba(255, 156, 214, 0.48) 28%, rgba(255, 186, 226, 0) 60%)",
          // Base diagonal soft wash
          "linear-gradient(135deg, #e2c6ff 0%, #ffdcf0 24%, #fff8fc 50%, #f5e6ff 76%, #f8c6ec 100%)",
        ].join(", "),
      }}
    >
      {/* Sweeping diagonal painterly & cel-shaded ribbons */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id={softBlurId} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="18" />
          </filter>

          <linearGradient id={`${uid}-pink-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff9bd9" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#ffc2ea" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#fff0f9" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id={`${uid}-lilac-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b993ff" stopOpacity="0.54" />
            <stop offset="50%" stopColor="#dcb8ff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#e8e8ff" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id={`${uid}-sky-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a8cbff" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#c7dcff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#edf3ff" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id={`${uid}-lower-pink`} x1="15%" y1="100%" x2="85%" y2="0%">
            <stop offset="0%" stopColor="#ffa2dc" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#ffc5e8" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fff6fb" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft blurred under-ribbons for dreamy pastel blending */}
        <g filter={`url(#${softBlurId})`}>
          <path
            d="M -120 420 C 160 280, 460 110, 820 -80 L 1060 -80 C 680 170, 320 390, -120 560 Z"
            fill={`url(#${uid}-pink-slash)`}
          />
          <path
            d="M 780 1080 C 1080 860, 1340 660, 1720 410 L 1720 680 C 1420 870, 1180 1000, 1020 1080 Z"
            fill={`url(#${uid}-lower-pink)`}
          />
          <path
            d="M -80 960 C 260 760, 560 560, 920 320 C 660 560, 320 820, 60 1060 Z"
            fill={`url(#${uid}-sky-slash)`}
          />
        </g>

        {/* Crisp cel-shaded diagonal brush streaks (top-left) */}
        <path
          d="M -60 355 L 430 65 L 590 -40 L 760 -40 L 340 225 L 155 320 L 210 270 L -60 415 Z"
          fill={`url(#${uid}-pink-slash)`}
          opacity="0.78"
        />
        <path
          d="M -40 210 L 320 -30 L 420 -30 L 95 170 L 155 125 L -40 250 Z"
          fill="#c498ff"
          opacity="0.32"
        />

        {/* Upper-right tapered periwinkle/lavender streaks */}
        <path
          d="M 1020 220 L 1460 -40 L 1640 -40 L 1180 230 L 1280 155 L 1055 280 Z"
          fill={`url(#${uid}-lilac-slash)`}
          opacity="0.72"
        />
        <path
          d="M 940 310 L 1380 40 L 1420 20 L 1045 265 Z"
          fill="#b8c4ff"
          opacity="0.34"
        />

        {/* Lower-left sweeping lavender/blue streaks */}
        <path
          d="M -40 1020 L 480 680 L 660 560 L 440 735 L 540 655 L 120 1020 Z"
          fill={`url(#${uid}-lilac-slash)`}
          opacity="0.65"
        />
        <path
          d="M -40 940 L 240 760 L 265 752 L 15 940 Z"
          fill="#ffffff"
          opacity="0.42"
        />

        {/* Lower-right pink & violet brush ribbons */}
        <path
          d="M 860 1040 L 1640 530 L 1640 740 L 1160 1040 Z"
          fill={`url(#${uid}-lower-pink)`}
          opacity="0.72"
        />
        <path
          d="M 730 1040 L 1165 760 L 1190 755 L 820 1040 Z"
          fill="#c59bff"
          opacity="0.48"
        />
        <path
          d="M 1340 725 C 1395 690, 1445 660, 1460 668 C 1472 675, 1425 710, 1365 745 C 1335 762, 1315 742, 1340 725 Z"
          fill="#ff9ad8"
          opacity="0.52"
        />
      </svg>

      {/* Corner-anchored graduated comic halftone clusters & 4-point sparkles */}
      {/* Top-Left Corner */}
      <svg
        className="absolute left-0 top-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#9e6ff4">
          {halftones.topLeft.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity} />
          ))}
        </g>
      </svg>

      {/* Top-Right Corner */}
      <svg
        className="absolute right-0 top-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#8c9ef5">
          {halftones.topRight.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity * 0.88} />
          ))}
        </g>
        <FourPointStar cx={428} cy={138} outer={24} inner={4.5} fill="#817ee8" opacity={0.65} />
      </svg>

      {/* Bottom-Left Corner */}
      <svg
        className="absolute bottom-0 left-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#7fa8f5">
          {halftones.bottomLeft.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity * 0.92} />
          ))}
        </g>
        <FourPointStar cx={112} cy={412} outer={36} inner={6.5} fill="#ffffff" opacity={0.62} />
      </svg>

      {/* Bottom-Right Corner */}
      <svg
        className="absolute bottom-0 right-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#ba6af0">
          {halftones.bottomRight.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity} />
          ))}
        </g>
        <FourPointStar cx={352} cy={446} outer={24} inner={4.5} fill="#9c6ae8" opacity={0.72} />
      </svg>

      {/* Subtle fine matte print grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.045] mix-blend-multiply">
        <filter id={grainId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>
    </div>
  );
}
