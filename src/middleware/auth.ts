import type { MiddlewareHandler } from 'hono';
import { verifyJwt } from '../lib/auth';

export const jwtAuth = (): MiddlewareHandler => {
  return async (c, next) => {
    const h = c.req.header('Authorization') ?? '';
    if (!h.startsWith('Bearer ')) return c.json({ ok: false, error: 'Unauthorized' }, 401);
    const token = h.slice(7);
    const decoded = verifyJwt(token);
    if (!decoded) return c.json({ ok: false, error: 'Invalid token' }, 401);
    // attach user to context
    (c as any).auth = decoded;
    await next();
  };

};

