import { Hono } from 'hono';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { db } from '../db';
import { users } from '../db/schema';
import { validateBody } from '../middleware/validate';
import { signJwt } from '../lib/auth';
import { eq } from 'drizzle-orm';

const app = new Hono();

// --- Register ---
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional()
});

app.post('/register', validateBody(registerSchema), async (c) => {
  const validated = (c.get('validated') as z.infer<typeof registerSchema>) ?? await c.req.json();
  const { email, password, name } = validated;

  const existing = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (existing.length) {
    return c.json({ ok: false, error: 'Email already in use' }, 409);
  }

  const hash = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    email,
    password_hash: hash,
    name: name ?? null
  });

  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

  return c.json({ ok: true, user: { id: user.id, email: user.email } });
});

// --- Login ---
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

app.post('/login', validateBody(loginSchema), async (c) => {
  // debug log (ชั่วคราว)
  console.log('Entered /login handler');

  const validated = (c.get('validated') as z.infer<typeof loginSchema>) ?? await c.req.json();
  console.log('validated:', validated);

  const { email, password } = validated;

  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];
  if (!user) return c.json({ ok: false, error: 'Invalid credentials' }, 401);

  const stored = user.password_hash as string;
  let match = false;

  try {
    if (stored && (stored.startsWith('$2a$') || stored.startsWith('$2b$') || stored.startsWith('$2y$'))) {
      match = await bcrypt.compare(password, stored);
    } else {
      // legacy plain text comparison (ชั่วคราว) + migrate
      match = password === stored;
      if (match) {
        const newHash = await bcrypt.hash(password, 10);
        await db.update(users).set({ password_hash: newHash }).where(eq(users.id, user.id));
        console.log(`Migrated user ${user.id} password to bcrypt`);
      }
    }
  } catch (err) {
    console.error('Password compare error:', err);
    return c.json({ ok: false, error: 'Internal error' }, 500);
  }

  if (!match) return c.json({ ok: false, error: 'Invalid credentials' }, 401);

  const token = signJwt({ sub: String(user.id), email: user.email });
  return c.json({ ok: true, token });
});

export default app;