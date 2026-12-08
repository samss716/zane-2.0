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

      const opacity = Math.min(0.46, 0.1 + Math.pow(norm, 1.15) * 0.36);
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
        reach: 320,
        maxRadius: 4.3,
        seed: 1.2,
      }),
      topRight: buildHalftoneDots({
        corner: "top-right",
        reach: 305,
        maxRadius: 4.0,
        seed: 2.8,
      }),
      bottomLeft: buildHalftoneDots({
        corner: "bottom-left",
        reach: 315,
        maxRadius: 4.1,
        seed: 4.1,
      }),
      bottomRight: buildHalftoneDots({
        corner: "bottom-right",
        reach: 325,
        maxRadius: 4.4,
        seed: 5.6,
      }),
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      style={{
        backgroundColor: "#fffdf7",
        backgroundImage: [
          // Wide luminous cream / warm-white center so most of the canvas reads clean & airy
          "radial-gradient(ellipse 80% 74% at 50% 48%, rgba(255, 253, 247, 0.96) 0%, rgba(255, 252, 245, 0.82) 58%, rgba(255, 252, 245, 0) 90%)",
          // Subtle top-left lavender into soft sakura pink glow
          "radial-gradient(circle at 4% 4%, rgba(190, 148, 255, 0.34) 0%, rgba(255, 182, 230, 0.22) 26%, rgba(255, 214, 240, 0) 50%)",
          // Subtle upper-right periwinkle-lavender wash
          "radial-gradient(circle at 96% 6%, rgba(176, 188, 255, 0.32) 0%, rgba(206, 222, 255, 0.2) 24%, rgba(224, 234, 255, 0) 48%)",
          // Subtle lower-left sky / periwinkle blue glow
          "radial-gradient(circle at 4% 80%, rgba(168, 206, 255, 0.34) 0%, rgba(206, 224, 255, 0.2) 24%, rgba(222, 234, 255, 0) 48%)",
          // Subtle bottom-left corner lilac-pink accent
          "radial-gradient(circle at 10% 98%, rgba(224, 166, 255, 0.24) 0%, rgba(255, 196, 238, 0.14) 22%, rgba(255, 214, 242, 0) 44%)",
          // Subtle bottom-right sakura pink into lavender glow
          "radial-gradient(circle at 96% 95%, rgba(196, 150, 255, 0.32) 0%, rgba(255, 178, 224, 0.24) 24%, rgba(255, 208, 236, 0) 48%)",
          // Cream-forward base diagonal wash
          "linear-gradient(135deg, #f3e8ff 0%, #fff3f8 18%, #fffdf7 46%, #fffcf5 78%, #fcebf6 100%)",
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
            <feGaussianBlur stdDeviation="20" />
          </filter>

          <linearGradient id={`${uid}-pink-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffaddf" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#ffd4ef" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-lilac-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c4a3ff" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#e3ccff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-sky-slash`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b0d0ff" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#d4e4ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-lower-pink`} x1="15%" y1="100%" x2="85%" y2="0%">
            <stop offset="0%" stopColor="#ffb3e2" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#ffd8f0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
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
          opacity="0.48"
        />
        <path
          d="M -40 210 L 320 -30 L 420 -30 L 95 170 L 155 125 L -40 250 Z"
          fill="#cbb0ff"
          opacity="0.18"
        />

        {/* Upper-right tapered periwinkle/lavender streaks */}
        <path
          d="M 1020 220 L 1460 -40 L 1640 -40 L 1180 230 L 1280 155 L 1055 280 Z"
          fill={`url(#${uid}-lilac-slash)`}
          opacity="0.46"
        />
        <path
          d="M 940 310 L 1380 40 L 1420 20 L 1045 265 Z"
          fill="#bcc8ff"
          opacity="0.22"
        />

        {/* Lower-left sweeping lavender/blue streaks */}
        <path
          d="M -40 1020 L 480 680 L 660 560 L 440 735 L 540 655 L 120 1020 Z"
          fill={`url(#${uid}-lilac-slash)`}
          opacity="0.42"
        />
        <path
          d="M -40 940 L 240 760 L 265 752 L 15 940 Z"
          fill="#ffffff"
          opacity="0.36"
        />

        {/* Lower-right pink & violet brush ribbons */}
        <path
          d="M 860 1040 L 1640 530 L 1640 740 L 1160 1040 Z"
          fill={`url(#${uid}-lower-pink)`}
          opacity="0.46"
        />
        <path
          d="M 730 1040 L 1165 760 L 1190 755 L 820 1040 Z"
          fill="#cbb0ff"
          opacity="0.26"
        />
        <path
          d="M 1340 725 C 1395 690, 1445 660, 1460 668 C 1472 675, 1425 710, 1365 745 C 1335 762, 1315 742, 1340 725 Z"
          fill="#ffaddf"
          opacity="0.32"
        />
      </svg>

      {/* Corner-anchored graduated comic halftone clusters & 4-point sparkles */}
      {/* Top-Left Corner */}
      <svg
        className="absolute left-0 top-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#9f78eb">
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
        <g fill="#8da2f0">
          {halftones.topRight.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity * 0.9} />
          ))}
        </g>
        <FourPointStar cx={428} cy={138} outer={24} inner={4.5} fill="#8b88e8" opacity={0.5} />
      </svg>

      {/* Bottom-Left Corner */}
      <svg
        className="absolute bottom-0 left-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#86acf2">
          {halftones.bottomLeft.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity * 0.92} />
          ))}
        </g>
        <FourPointStar cx={112} cy={412} outer={36} inner={6.5} fill="#cbb8f5" opacity={0.48} />
      </svg>

      {/* Bottom-Right Corner */}
      <svg
        className="absolute bottom-0 right-0 h-[44vmin] w-[44vmin] min-h-[220px] min-w-[220px] max-h-[480px] max-w-[480px]"
        viewBox="0 0 500 500"
      >
        <g fill="#b57ae6">
          {halftones.bottomRight.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fillOpacity={d.opacity} />
          ))}
        </g>
        <FourPointStar cx={352} cy={446} outer={24} inner={4.5} fill="#a37ae8" opacity={0.52} />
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
