import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db';
import { wishlist } from '../db/schema';
import { validateBody } from '../middleware/validate';
import { jwtAuth } from '../middleware/auth';

const app = new Hono();

const addSchema = z.object({
  product_id: z.coerce.bigint()
});

app.use('*', jwtAuth());

app.get('/', async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const rows = await db.select().from(wishlist).where(wishlist.user_id.eq(userId));
  return c.json({ ok: true, data: rows });
});

app.post('/', validateBody(addSchema), async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const b = (c as any).validated;
  const existing = await db.select().from(wishlist).where(wishlist.user_id.eq(userId).and(wishlist.product_id.eq(b.product_id))).limit(1);
  if (existing.length) return c.json({ ok: true });
  const res = await db.insert(wishlist).values({
    user_id: userId,
    product_id: b.product_id
  }).returning();
  return c.json({ ok: true, inserted: res[0] });
});

app.delete('/:id', async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const id = BigInt(c.req.param('id'));
  await db.delete(wishlist).where(wishlist.id.eq(id).and(wishlist.user_id.eq(userId)));
  return c.json({ ok: true });
});

export default app;
