import type { Request, Response, NextFunction } from "express";

export function validateHideDone(req: Request, res: Response, next: NextFunction): void {
  const { hideDone } = req.query;

  if (hideDone === undefined) {
    next();
    return;
  }

  if (hideDone !== "true" && hideDone !== "false") {
    res.status(400).json({ error: "Параметр hideDone должен быть 'true' или 'false'" });
    return;
  }

  next();
}