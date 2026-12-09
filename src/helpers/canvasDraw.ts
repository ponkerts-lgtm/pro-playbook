import type { DryEraseStroke, StrokePoint } from '../types/playbook';

export const MARKER_STROKE_WIDTH = 3.2;
export const ERASER_STROKE_WIDTH = 26;

export function getNormalizedCanvasPos(
  canvasEl: HTMLCanvasElement,
  evt: { clientX: number; clientY: number }
): StrokePoint {
  const rect = canvasEl.getBoundingClientRect();
  return {
    nx: Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width)),
    ny: Math.max(0, Math.min(1, (evt.clientY - rect.top) / rect.height)),
  };
}

function drawSingleStroke(
  ctx: CanvasRenderingContext2D,
  stroke: DryEraseStroke,
  width: number,
  height: number
): void {
  if (!stroke.points.length) return;

  const isEraser = stroke.tool === 'eraser';
  ctx.save();
  ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
  ctx.strokeStyle = isEraser ? '#000000' : stroke.color;
  ctx.fillStyle = isEraser ? '#000000' : stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.beginPath();

  if (stroke.points.length === 1) {
    const p = stroke.points[0];
    ctx.arc(p.nx * width, p.ny * height, stroke.width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  const first = stroke.points[0];
  ctx.moveTo(first.nx * width, first.ny * height);
  for (let i = 1; i < stroke.points.length; i++) {
    const prev = stroke.points[i - 1];
    const curr = stroke.points[i];
    const midX = ((prev.nx + curr.nx) / 2) * width;
    const midY = ((prev.ny + curr.ny) / 2) * height;
    ctx.quadraticCurveTo(prev.nx * width, prev.ny * height, midX, midY);
  }
  const last = stroke.points[stroke.points.length - 1];
  ctx.lineTo(last.nx * width, last.ny * height);
  ctx.stroke();
  ctx.restore();
}

export function drawAllStrokesOnCanvas(
  canvas: HTMLCanvasElement | null,
  container: HTMLDivElement | null,
  strokes: DryEraseStroke[],
  activeStroke: DryEraseStroke | null
): void {
  if (!canvas || !container) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = container.getBoundingClientRect();
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const allStrokes = activeStroke ? [...strokes, activeStroke] : strokes;
  for (const stroke of allStrokes) {
    drawSingleStroke(ctx, stroke, width, height);
  }
}
