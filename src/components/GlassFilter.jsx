/**
 * SVG displacement maps for true edge refraction.
 *
 * backdrop-filter: blur() only blurs — it never displaces. Real glass bends
 * what is behind it, hardest at the rim. These two maps encode that bend:
 * mid-grey (128) means "no shift", so each map stays neutral through the
 * middle and ramps to black/white at the edges, pushing the backdrop outward
 * as it approaches the pill's curve.
 *
 * Channel trick: a gradient between rgb(0,128,128) and rgb(255,128,128) varies
 * only RED, leaving green and blue pinned at 128. So mapX drives horizontal
 * displacement alone (reading B — a flat 128 — for the vertical axis), and
 * mapY drives vertical alone. Chaining them gives both axes independently.
 *
 * Chrome and Edge support url() in backdrop-filter; Safari and Firefox do not
 * and simply ignore the layer that uses this, falling back to frosted blur.
 */
const mapSvg = (horizontal) => {
  const [a, b] = horizontal
    ? ['rgb(0,128,128)', 'rgb(255,128,128)']
    : ['rgb(128,0,128)', 'rgb(128,255,128)']
  const [x2, y2] = horizontal ? [1, 0] : [0, 1]
  const [inner, outer] = horizontal ? [0.22, 0.78] : [0.34, 0.66]

  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="52">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="${x2}" y2="${y2}">` +
      `<stop offset="0" stop-color="${a}"/>` +
      `<stop offset="${inner}" stop-color="rgb(128,128,128)"/>` +
      `<stop offset="${outer}" stop-color="rgb(128,128,128)"/>` +
      `<stop offset="1" stop-color="${b}"/>` +
      `</linearGradient></defs>` +
      `<rect width="160" height="52" fill="url(%23g)"/></svg>`,
  )}`
}

export default function GlassFilter() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
    >
      <filter
        id="liquid-refract"
        x="0%"
        y="0%"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={mapSvg(true)}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          result="mapX"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="mapX"
          scale="22"
          xChannelSelector="R"
          yChannelSelector="B"
          result="shiftX"
        />
        <feImage
          href={mapSvg(false)}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          result="mapY"
        />
        <feDisplacementMap
          in="shiftX"
          in2="mapY"
          scale="14"
          xChannelSelector="B"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}
