import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db';
import { cart } from '../db/schema';
import { validateBody } from '../middleware/validate';
import { jwtAuth } from '../middleware/auth';

const app = new Hono();

const addSchema = z.object({
  product_id: z.coerce.bigint(),
  qty: z.number().int().min(1).optional().default(1)
});

app.use('*', jwtAuth());

app.get('/', async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const rows = await db.select().from(cart).where(cart.user_id.eq(userId));
  return c.json({ ok: true, data: rows });
});

app.post('/', validateBody(addSchema), async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const b = (c as any).validated;
  // upsert simple: try to find existing
  const existing = await db.select().from(cart).where(cart.user_id.eq(userId).and(cart.product_id.eq(b.product_id))).limit(1);
  if (existing.length) {
    await db.update(cart).set({ qty: existing[0].qty + Number(b.qty) }).where(cart.id.eq(existing[0].id));
    return c.json({ ok: true });
  }
  const res = await db.insert(cart).values({
    user_id: userId,
    product_id: b.product_id,
    qty: b.qty
  }).returning();
  return c.json({ ok: true, inserted: res[0] });
});

app.delete('/:id', async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const id = BigInt(c.req.param('id'));
  // only allow deleting own
  await db.delete(cart).where(cart.id.eq(id).and(cart.user_id.eq(userId)));
  return c.json({ ok: true });
});

export default app;
