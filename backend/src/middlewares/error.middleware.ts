import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/types';
import multer from 'multer';

interface ErrorResponse {
  error: string;
  statusCode: number;
  timestamp: string;
}

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File size exceeds the maximum limit of 5MB';
    } else {
      message = err.message;
    }
  } else if (err.message) {
    message = err.message;
  }

  const errorResponse: ErrorResponse = {
    error: message,
    statusCode,
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(errorResponse);
};

