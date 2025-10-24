import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db';
import { orders, order_items, cart, products } from '../db/schema';
import { validateBody } from '../middleware/validate';
import { jwtAuth } from '../middleware/auth';

const app = new Hono();

const createSchema = z.object({
  items: z.array(z.object({ product_id: z.coerce.bigint(), qty: z.number().int().min(1) }))
});

app.use('*', jwtAuth());

app.get('/', async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const rows = await db.select().from(orders).where(orders.user_id.eq(userId));
  return c.json({ ok: true, data: rows });
});

app.post('/', validateBody(createSchema), async (c) => {
  const userId = BigInt((c as any).auth.sub);
  const body = (c as any).validated;
  // compute total and create order + items in a transaction
  const conn = (db as any).client; // drizzle mysql2 pool wrapper exposes client
  const trx = await conn.getConnection();
  try {
    await trx.beginTransaction();
    let total = 0;
    for (const it of body.items) {
      const p = await trx.query('SELECT price, stock FROM products WHERE id = ? LIMIT 1', [it.product_id]);
      const row = p[0][0];
      if (!row) throw new Error('Product not found: ' + String(it.product_id));
      if (row.stock < Number(it.qty)) throw new Error('Insufficient stock for product ' + String(it.product_id));
      total += Number(row.price) * Number(it.qty);
    }
    const [orderRes] = await trx.query('INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?) ', [Number(userId), total, 'pending']);
    const orderId = orderRes.insertId;
    for (const it of body.items) {
      await trx.query('INSERT INTO order_items (order_id, product_id, qty, price) VALUES (?, ?, ?, ?)', [orderId, Number(it.product_id), Number(it.qty), 0]);
      // optionally decrement stock
      await trx.query('UPDATE products SET stock = stock - ? WHERE id = ?', [Number(it.qty), Number(it.product_id)]);
      // remove from cart
      await trx.query('DELETE FROM cart WHERE user_id = ? AND product_id = ?', [Number(userId), Number(it.product_id)]);
    }
    await trx.commit();
    return c.json({ ok: true, orderId });
  } catch (err) {
    await trx.rollback();
    return c.json({ ok: false, error: (err as any).message }, 400);
  } finally {
    trx.release();
  }
});

export default app;
