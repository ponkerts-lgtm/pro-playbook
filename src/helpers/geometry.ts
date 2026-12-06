import type { PlayerId, PlayerPose, Point } from '../types/playbook';

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function quadBezierPoint(p0: Point, p1: Point, p2: Point, t: number): Point {
  const inv = 1 - t;
  return {
    x: inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x,
    y: inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y,
  };
}

export interface TrimmedEndpoints {
  sx: number;
  sy: number;
  ex: number;
  ey: number;
}

export function getTrimmedEndpoints(
  from: Point,
  to: Point,
  ctrl?: Point | null,
  trimStart = 0,
  trimEnd = 0
): TrimmedEndpoints {
  let sx = from.x;
  let sy = from.y;
  let ex = to.x;
  let ey = to.y;

  const dirStartX = (ctrl ? ctrl.x : to.x) - from.x;
  const dirStartY = (ctrl ? ctrl.y : to.y) - from.y;
  const lenStart = Math.hypot(dirStartX, dirStartY) || 1;
  if (trimStart > 0 && lenStart > trimStart + 4) {
    sx += (dirStartX / lenStart) * trimStart;
    sy += (dirStartY / lenStart) * trimStart;
  }

  const dirEndX = to.x - (ctrl ? ctrl.x : from.x);
  const dirEndY = to.y - (ctrl ? ctrl.y : from.y);
  const lenEnd = Math.hypot(dirEndX, dirEndY) || 1;
  if (trimEnd > 0 && lenEnd > trimEnd + 4) {
    ex -= (dirEndX / lenEnd) * trimEnd;
    ey -= (dirEndY / lenEnd) * trimEnd;
  }

  return { sx, sy, ex, ey };
}

export function buildWavyDribblePath(
  from: Point,
  to: Point,
  ctrl?: Point,
  trimStart = 18,
  trimEnd = 18
): string {
  const { sx, sy, ex, ey } = getTrimmedEndpoints(from, to, ctrl, trimStart, trimEnd);
  const p0: Point = { x: sx, y: sy };
  const p2: Point = { x: ex, y: ey };
  const p1: Point = ctrl || { x: (sx + ex) / 2, y: (sy + ey) / 2 };

  const samples = 40;
  const pts: Point[] = [];
  let totalLen = 0;

  for (let i = 0; i <= samples; i++) {
    const pt = quadBezierPoint(p0, p1, p2, i / samples);
    if (i > 0) {
      totalLen += Math.hypot(pt.x - pts[i - 1].x, pt.y - pts[i - 1].y);
    }
    pts.push(pt);
  }

  const waveLength = 15;
  const amplitude = 4.2;
  const dParts: string[] = [`M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`];
  let dist = 0;

  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const segLen = Math.hypot(curr.x - prev.x, curr.y - prev.y) || 1;
    dist += segLen;

    const progress = dist / (totalLen || 1);
    let taper = 1;
    if (progress < 0.08) taper = progress / 0.08;
    if (progress > 0.84) taper = Math.max(0, (1 - progress) / 0.16);

    const nx = -(curr.y - prev.y) / segLen;
    const ny = (curr.x - prev.x) / segLen;
    const offset = Math.sin((dist / waveLength) * Math.PI * 2) * amplitude * taper;

    const wx = curr.x + nx * offset;
    const wy = curr.y + ny * offset;
    dParts.push(`L ${wx.toFixed(1)} ${wy.toFixed(1)}`);
  }

  dParts.push(`L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
  return dParts.join(' ');
}

export function getBallCoordsForHolder(
  offensePose: PlayerPose | undefined,
  holderId: PlayerId
): Point {
  const p = offensePose?.[holderId];
  if (!p) return { x: 280, y: 250 };
  const dx = p.x > 280 ? -15 : 15;
  const dy = p.y > 140 ? -13 : 13;
  return { x: p.x + dx, y: p.y + dy };
}

export function clientToCourtCoords(
  svgElement: SVGSVGElement,
  clientX: number,
  clientY: number
): Point {
  const rect = svgElement.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * 560;
  const y = ((clientY - rect.top) / rect.height) * 500;
  return {
    x: Math.round(Math.max(24, Math.min(536, x))),
    y: Math.round(Math.max(24, Math.min(476, y))),
  };
}
