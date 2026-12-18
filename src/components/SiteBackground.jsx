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
      style={{ backgroundColor: "#fffdf7" }}
    >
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

      {/* Subtle fine matte print grain / dither texture */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.06] mix-blend-multiply">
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
