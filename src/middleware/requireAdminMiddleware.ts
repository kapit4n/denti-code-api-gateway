import { Request, Response, NextFunction } from 'express';

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const raw = req.headers['x-user-roles'];
  const roles = typeof raw === 'string' ? raw.split(',').map((s) => s.trim()) : [];
  if (!roles.includes('ADMIN')) {
    res.status(403).json({ message: 'Forbidden: administrator role required.' });
    return;
  }
  next();
}
