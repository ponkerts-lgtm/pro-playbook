import type React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DryEraseStroke, DryEraseTool } from '../types/playbook';
import { DRY_ERASE_INKS } from '../constants/court';
import {
  drawAllStrokesOnCanvas,
  ERASER_STROKE_WIDTH,
  getNormalizedCanvasPos,
  MARKER_STROKE_WIDTH,
} from '../helpers/canvasDraw';

export interface EraserCursorPos {
  x: number;
  y: number;
}

export interface DryEraseController {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  containerRef: React.RefObject<HTMLDivElement>;
  drawMode: boolean;
  setDrawMode: (enabled: boolean) => void;
  toggleDrawMode: () => void;
  tool: DryEraseTool;
  selectTool: (tool: DryEraseTool) => void;
  toggleEraser: () => void;
  inkColor: string;
  selectInk: (color: string) => void;
  eraserCursor: EraserCursorPos | null;
  strokeCount: number;
  undoStroke: () => void;
  clearBoard: () => void;
  pointerHandlers: {
    onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    onPointerLeave: () => void;
  };
}

export function useDryEraseCanvas(showToast?: (msg: string) => void): DryEraseController {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [drawMode, setDrawModeState] = useState(false);
  const [tool, setTool] = useState<DryEraseTool>('marker');
  const [inkColor, setInkColor] = useState<string>(DRY_ERASE_INKS[0].color);
  const [strokes, setStrokes] = useState<DryEraseStroke[]>([]);
  const [eraserCursor, setEraserCursor] = useState<EraserCursorPos | null>(null);

  const strokesRef = useRef<DryEraseStroke[]>([]);
  const currentStrokeRef = useRef<DryEraseStroke | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    strokesRef.current = strokes;
  }, [strokes]);

  useEffect(() => {
    if (!drawMode || tool !== 'eraser') {
      setEraserCursor(null);
    }
  }, [drawMode, tool]);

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

  const selectTool = useCallback(
    (nextTool: DryEraseTool) => {
      setTool(nextTool);
      if (!drawMode) {
        setDrawModeState(true);
        showToast?.(nextTool === 'eraser' ? 'Eraser active' : 'Marker active');
      }
    },
    [drawMode, showToast]
  );

  const toggleEraser = useCallback(() => {
    if (drawMode && tool === 'eraser') {
      setTool('marker');
      showToast?.('Marker active');
      return;
    }
    setTool('eraser');
    setDrawModeState(true);
    showToast?.('Eraser active');
  }, [drawMode, showToast, tool]);

  const selectInk = useCallback(
    (color: string) => {
      setInkColor(color);
      setTool('marker');
      if (!drawMode) setDrawMode(true);
    },
    [drawMode, setDrawMode]
  );

  const updateCursorPreview = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!drawMode || tool !== 'eraser' || !canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      setEraserCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    },
    [drawMode, tool]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!drawMode || !canvasRef.current) return;
      e.preventDefault();
      updateCursorPreview(e);
      if (tool === 'eraser' && strokesRef.current.length === 0) return;

      e.currentTarget.setPointerCapture(e.pointerId);
      isDrawingRef.current = true;
      currentStrokeRef.current = {
        tool,
        color: inkColor,
        width: tool === 'eraser' ? ERASER_STROKE_WIDTH : MARKER_STROKE_WIDTH,
        points: [getNormalizedCanvasPos(canvasRef.current, e)],
      };
      redrawAllStrokes();
    },
    [drawMode, inkColor, redrawAllStrokes, tool, updateCursorPreview]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      updateCursorPreview(e);
      if (!isDrawingRef.current || !currentStrokeRef.current || !canvasRef.current) return;
      e.preventDefault();
      const pt = getNormalizedCanvasPos(canvasRef.current, e);
      const pts = currentStrokeRef.current.points;
      const last = pts[pts.length - 1];
      if (Math.hypot(pt.nx - last.nx, pt.ny - last.ny) <= 0.002) return;
      pts.push(pt);
      redrawAllStrokes();
    },
    [redrawAllStrokes, updateCursorPreview]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'touch') setEraserCursor(null);
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const finished = currentStrokeRef.current;
    currentStrokeRef.current = null;
    if (finished) setStrokes((prev) => [...prev, finished]);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setEraserCursor(null);
  }, []);

  const undoStroke = useCallback(() => setStrokes((prev) => prev.slice(0, -1)), []);

  const clearBoard = useCallback(() => {
    currentStrokeRef.current = null;
    setStrokes([]);
    setTool('marker');
    showToast?.('Board wiped clean');
  }, [showToast]);

  const pointerHandlers = useMemo(
    () => ({
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerLeave,
    }),
    [handlePointerDown, handlePointerLeave, handlePointerMove, handlePointerUp]
  );

  return useMemo(
    () => ({
      canvasRef,
      containerRef,
      drawMode,
      setDrawMode,
      toggleDrawMode,
      tool,
      selectTool,
      toggleEraser,
      inkColor,
      selectInk,
      eraserCursor,
      strokeCount: strokes.length,
      undoStroke,
      clearBoard,
      pointerHandlers,
    }),
    [
      clearBoard,
      drawMode,
      eraserCursor,
      inkColor,
      pointerHandlers,
      selectInk,
      selectTool,
      setDrawMode,
      strokes.length,
      toggleDrawMode,
      toggleEraser,
      tool,
      undoStroke,
    ]
  );
}
