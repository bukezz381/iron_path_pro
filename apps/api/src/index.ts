import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { drizzle } from 'drizzle-orm/d1';
import { users } from './db/schema';

type Bindings = { DB: D1Database };
const app = new Hono<{ Bindings: Bindings }>();

app.use('/*', cors());

app.get('/', (c) => c.json({ message: 'IronPath API is Alive' }));

app.get('/users', async (c) => {
  try {
    const db = drizzle(c.env.DB);
    const result = await db.select().from(users).all();
    return c.json({ success: true, data: result });
  } catch (error: any) {
    console.error("❌ GET /users FAILED:", error); // Logs to Terminal
    return c.json({ success: false, error: String(error.message) }, 500);
  }
});

app.post('/auth/register', async (c) => {
  try {
    const db = drizzle(c.env.DB);
    const body = await c.req.json();
    const { email, fullName, role, password } = body;

    console.log("📝 Attempting to register:", email);

    const newId = crypto.randomUUID();
    await db.insert(users).values({
      id: newId,
      email,
      fullName,
      role: role || 'client',
      passwordHash: password,
    });

    console.log("✅ User registered:", newId);
    return c.json({ success: true, userId: newId });

  } catch (error: any) {
    console.error("❌ REGISTER FAILED:", error); // Logs to Terminal
    return c.json({ success: false, error: String(error.message) }, 500);
  }
});

export default app;