import { Context, Next } from 'hono';
import { ZodError, ZodSchema } from 'zod';

export const validateBody = (schema: ZodSchema<any>) => {
  return async (c: Context, next: Next) => {
    try {
      // พยายาม parse body (await เพราะเป็น Promise)
      const body = await c.req.json();

      // validate/parse ด้วย zod (จะ throw ถ้าไม่ผ่าน)
      const parsed = schema.parse(body);

      // เก็บผลที่ validate สำเร็จไว้ใน context
      c.set('validated', parsed);

      // ค่อยไปเรียก handler ถัดไป
      await next();
    } catch (err) {
      // ถ้าเป็น ZodError ให้ส่งรายละเอียดกลับไป
      if (err instanceof ZodError) {
        return c.json({ ok: false, error: err.errors }, 400);
      }
      // ถ้า parse ผิดพลาดหรือ body ไม่มี ให้ตอบ 400
      return c.json({ ok: false, error: 'Invalid request body' }, 400);
    }
  };
};