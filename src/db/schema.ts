import { mysqlTable, bigint, int, varchar, text, timestamp, decimal } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  password_hash: varchar('password_hash', { length: 255 }).notNull(),
  name: varchar('name', { length: 100 }),
  created_at: timestamp('created_at').defaultNow().notNull()
});

export const products = mysqlTable('products', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  stock: int('stock').default(0).notNull(),
  image: varchar('image', { length: 512 }),
  created_at: timestamp('created_at').defaultNow().notNull()
});

export const cart = mysqlTable('cart', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  user_id: bigint('user_id', { mode: 'number' }),
  product_id: bigint('product_id', { mode: 'number' }),
  qty: int('qty').default(1).notNull(),
  added_at: timestamp('added_at').defaultNow().notNull()
});

export const wishlist = mysqlTable('wishlist', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  user_id: bigint('user_id', { mode: 'number' }),
  product_id: bigint('product_id', { mode: 'number' }),
  added_at: timestamp('added_at').defaultNow().notNull()
});

export const orders = mysqlTable('orders', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  user_id: bigint('user_id', { mode: 'number' }),
  total: decimal('total', { precision: 12, scale: 2 }),
  status: varchar('status', { length: 50 }).default('pending').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

export const order_items = mysqlTable('order_items', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  order_id: bigint('order_id', { mode: 'number' }),
  product_id: bigint('product_id', { mode: 'number' }),
  qty: int('qty'),
  price: decimal('price', { precision: 10, scale: 2 })
});

