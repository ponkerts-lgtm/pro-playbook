import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../lib/errors.js';
import { logJson } from '../lib/logger.js';

export function notFoundMiddleware(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
      requestId: req.requestId ?? null,
    },
  });
}

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
        requestId: req.requestId ?? null,
      },
    });
    return;
  }

  logJson('error', 'unhandled_server_error', {
    request_id: req.requestId ?? null,
    method: req.method,
    path: req.originalUrl,
    error: err instanceof Error ? err.message : String(err),
  });

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected server error occurred',
      requestId: req.requestId ?? null,
    },
  });
}
