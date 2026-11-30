import { useEffect } from 'react';

/*
  Displacement map for a lens-like edge: red encodes horizontal shift, green
  vertical shift, and the neutral (#808080) rounded centre leaves the middle
  undistorted, so only the rim bends what sits behind the glass.
*/
const map = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>
<defs>
<linearGradient id='x' x1='0' x2='1'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#f00'/></linearGradient>
<linearGradient id='y' y1='0' y2='1' x1='0' x2='0'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#0f0'/></linearGradient>
<filter id='b' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='5'/></filter>
</defs>
<rect width='100' height='100' fill='url(#x)'/>
<rect width='100' height='100' fill='url(#y)' style='mix-blend-mode:screen'/>
<rect x='14' y='14' width='72' height='72' rx='20' fill='#808080' filter='url(#b)'/>
</svg>`;

const mapUri = `data:image/svg+xml,${encodeURIComponent(map)}`;

/**
 * Hidden SVG filter used by `.glass-refract`. SVG filters inside
 * backdrop-filter only work in Chromium, so refraction is switched on there
 * and every other browser keeps the plain blurred glass.
 */
export const LiquidGlassDefs = () => {
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    const isChromium = Boolean(brands?.some((b) => /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand)));
    if (isChromium) document.documentElement.classList.add('lg-refract');
    return () => document.documentElement.classList.remove('lg-refract');
  }, []);

  return (
    <svg aria-hidden width="0" height="0" style={{ position: 'absolute', width: 0, height: 0 }}>
      <filter
        id="lg-refract"
        x="0"
        y="0"
        width="100%"
        height="100%"
        primitiveUnits="objectBoundingBox"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={mapUri} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="0.12" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
};
