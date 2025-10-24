import 'dotenv/config';
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import products from './routes/products';
import auth from './routes/auth';
import cart from './routes/cart';
import wishlist from './routes/wishlist';
import orders from './routes/orders';

const app = new Hono();

app.use('*', async (c, next) => {
  c.header('Content-Type', 'application/json');
  await next();
});

app.route('/api/products', products);
app.route('/api/auth', auth);
app.route('/api/cart', cart);
app.route('/api/wishlist', wishlist);
app.route('/api/orders', orders);

app.get('/', (c) => c.text('Ecom Backend (Hono)'));

// อ่านพอร์ตจาก env หรือ fallback เป็น 3000
const portFromEnv = Number(process.env.PORT) || undefined;
const portFromArg = Number(process.argv[2]) || undefined;
const port = portFromEnv || portFromArg || 3000;

// ใช้ serve จาก @hono/node-server แทน app.listen
serve(app, { port });

console.log(`Server running on http://localhost:${port}`);