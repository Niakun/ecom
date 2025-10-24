import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db';
import { products } from '../db/schema';
import { validateBody } from '../middleware/validate';
import { jwtAuth } from '../middleware/auth';

const app = new Hono();

const productSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  price: z.coerce.number().gte(0),
  stock: z.number().int().nonnegative().optional(),
  image: z.string().optional()
});

app.get('/', async (c) => {
  const rows = await db.select().from(products).limit(200);
  return c.json({ ok: true, data: rows });
});

app.get('/:id', async (c) => {
  const id = BigInt(c.req.param('id'));
  const row = await db.select().from(products).where(products.id.eq(id)).limit(1);
  return c.json({ ok: true, data: row[0] ?? null });
});

// Protected routes (example: admin)
app.post('/', jwtAuth(), validateBody(productSchema), async (c) => {
  const b = (c as any).validated;
  const res = await db.insert(products).values({
    title: b.title,
    slug: b.slug,
    description: b.description ?? null,
    price: b.price,
    stock: b.stock ?? 0,
    image: b.image ?? null
  }).returning();
  return c.json({ ok: true, inserted: res[0] });
});

app.put('/:id', jwtAuth(), validateBody(productSchema), async (c) => {
  const id = BigInt(c.req.param('id'));
  const b = (c as any).validated;
  await db.update(products).set({
    title: b.title,
    slug: b.slug,
    description: b.description ?? null,
    price: b.price,
    stock: b.stock ?? 0,
    image: b.image ?? null
  }).where(products.id.eq(id));
  return c.json({ ok: true });
});

app.delete('/:id', jwtAuth(), async (c) => {
  const id = BigInt(c.req.param('id'));
  await db.delete(products).where(products.id.eq(id));
  return c.json({ ok: true });
});

export default app;
