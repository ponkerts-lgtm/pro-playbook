import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { DryEraseStroke } from '../types/playbook';
import { DRY_ERASE_INKS } from '../constants/court';
import { drawAllStrokesOnCanvas, getNormalizedCanvasPos } from '../helpers/canvasDraw';

export interface DryEraseController {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  containerRef: React.RefObject<HTMLDivElement>;
  drawMode: boolean;
  setDrawMode: (enabled: boolean) => void;
  toggleDrawMode: () => void;
  inkColor: string;
  selectInk: (color: string) => void;
  strokeCount: number;
  undoStroke: () => void;
  clearBoard: () => void;
  pointerHandlers: {
    onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  };
}

export function useDryEraseCanvas(showToast?: (msg: string) => void): DryEraseController {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [drawMode, setDrawModeState] = useState(false);
  const [inkColor, setInkColor] = useState<string>(DRY_ERASE_INKS[0].color);
  const [strokes, setStrokes] = useState<DryEraseStroke[]>([]);

  const strokesRef = useRef<DryEraseStroke[]>([]);
  const currentStrokeRef = useRef<DryEraseStroke | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    strokesRef.current = strokes;
  }, [strokes]);

  const redrawAllStrokes = useCallback(() => {
    drawAllStrokesOnCanvas(
      canvasRef.current,
      containerRef.current,
      strokesRef.current,
      currentStrokeRef.current
    );
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAllStrokes();
  }, [redrawAllStrokes]);

  useEffect(() => {
    redrawAllStrokes();
  }, [strokes, redrawAllStrokes]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    resizeCanvas();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(container);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const setDrawMode = useCallback(
    (enabled: boolean) => {
      setDrawModeState(enabled);
      if (enabled) showToast?.('Draw mode active');
    },
    [showToast]
  );

  const toggleDrawMode = useCallback(() => setDrawMode(!drawMode), [drawMode, setDrawMode]);

  const selectInk = useCallback(
    (color: string) => {
      setInkColor(color);
      if (!drawMode) setDrawMode(true);
    },
    [drawMode, setDrawMode]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!drawMode || !canvasRef.current) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      isDrawingRef.current = true;
      currentStrokeRef.current = {
        color: inkColor,
        width: 3.2,
        points: [getNormalizedCanvasPos(canvasRef.current, e)],
      };
      redrawAllStrokes();
    },
    [drawMode, inkColor, redrawAllStrokes]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current || !currentStrokeRef.current || !canvasRef.current) return;
      e.preventDefault();
      const pt = getNormalizedCanvasPos(canvasRef.current, e);
      const pts = currentStrokeRef.current.points;
      const last = pts[pts.length - 1];
      if (Math.hypot(pt.nx - last.nx, pt.ny - last.ny) <= 0.002) return;
      pts.push(pt);
      redrawAllStrokes();
    },
    [redrawAllStrokes]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const finished = currentStrokeRef.current;
    currentStrokeRef.current = null;
    if (finished) setStrokes((prev) => [...prev, finished]);
  }, []);

  const undoStroke = useCallback(() => setStrokes((prev) => prev.slice(0, -1)), []);

  const clearBoard = useCallback(() => {
    currentStrokeRef.current = null;
    setStrokes([]);
    showToast?.('Board wiped clean');
  }, [showToast]);

  return {
    canvasRef,
    containerRef,
    drawMode,
    setDrawMode,
    toggleDrawMode,
    inkColor,
    selectInk,
    strokeCount: strokes.length,
    undoStroke,
    clearBoard,
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
    },
  };
}
