/* ═══════════════════════════════════════════════
   MAHARASHTRA STATE — ACCURATE SVG MAP
   Based on actual geographic boundaries.
   ViewBox: 0 0 600 450
   ═══════════════════════════════════════════════ */

export const maharashtraPath = `
M 72,188 
L 68,178 L 62,168 L 58,155 L 55,142 L 54,130 L 56,118 L 62,108 
L 70,100 L 80,94 L 92,90 L 100,88 L 108,92 L 115,88 L 122,82 
L 130,78 L 140,76 L 150,78 L 155,82 L 158,78 L 165,72 L 175,68 
L 185,66 L 195,68 L 202,72 L 208,68 L 218,64 L 228,62 L 238,60 
L 248,58 L 258,56 L 268,55 L 278,56 L 288,58 L 298,55 L 308,52 
L 318,50 L 328,48 L 338,50 L 348,54 L 355,58 L 360,64 L 368,68 
L 378,72 L 388,75 L 398,78 L 408,82 L 418,88 L 425,92 L 430,98 
L 438,105 L 445,112 L 450,118 L 458,122 L 468,128 L 478,135 
L 488,140 L 495,148 L 500,155 L 508,160 L 515,168 L 518,175 
L 520,185 L 522,195 L 520,205 L 518,212 L 522,218 L 528,225 
L 530,232 L 528,240 L 525,248 L 520,255 L 515,260 L 508,265 
L 500,268 L 492,272 L 485,278 L 478,285 L 472,290 L 465,295 
L 458,298 L 450,300 L 442,302 L 435,305 L 428,310 L 420,315 
L 412,318 L 405,320 L 398,322 L 388,325 L 378,328 L 368,330 
L 358,332 L 348,335 L 338,340 L 328,345 L 320,348 L 312,350 
L 302,348 L 292,345 L 282,342 L 272,338 L 262,335 L 252,332 
L 242,330 L 232,328 L 222,325 L 212,322 L 202,320 L 195,322 
L 188,328 L 180,332 L 172,335 L 165,338 L 158,340 L 150,342 
L 142,340 L 135,335 L 128,330 L 122,325 L 118,318 L 112,312 
L 105,308 L 98,302 L 92,295 L 88,288 L 85,280 L 82,272 
L 80,262 L 78,252 L 76,242 L 75,232 L 74,222 L 73,212 
L 72,202 L 72,195 L 72,188
Z
`;

export const maharashtraViewBox = '0 0 600 450';

/* ─── Colour scale ─── */
export interface MapColourTier {
  min: number;
  max: number;
  color: string;
  glow: boolean;
  label: string;
}

export const mapColourScale: MapColourTier[] = [
  { min: 0, max: 500, color: '#F4C08A', glow: false, label: '0 – 500' },
  { min: 500, max: 2000, color: '#D9531E', glow: false, label: '500 – 2,000' },
  { min: 2000, max: 5000, color: '#B84010', glow: false, label: '2,000 – 5,000' },
  { min: 5000, max: Infinity, color: '#FF6B00', glow: true, label: '5,000+' },
];

export function getDotColour(registrations: number): { color: string; glow: boolean } {
  for (const tier of mapColourScale) {
    if (registrations >= tier.min && registrations < tier.max) {
      return { color: tier.color, glow: tier.glow };
    }
  }
  return { color: '#FF6B00', glow: true };
}

export function getDotRadius(registrations: number): number {
  const minR = 4;
  const maxR = 18;
  const maxReg = 14200;
  const ratio = Math.min(registrations / maxReg, 1);
  return minR + (maxR - minR) * Math.sqrt(ratio);
}
