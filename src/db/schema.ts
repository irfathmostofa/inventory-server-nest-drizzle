import {
  pgTable,
  serial,
  varchar,
  timestamp,
  integer,
  numeric,
} from 'drizzle-orm/pg-core';
import { BaseColumns } from '../common/entities/base.entity';

// Users table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: varchar('role', { length: 20 }).notNull(),
  ...BaseColumns,
});

// Products table
export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  category: varchar('category', { length: 50 }),
  unit: varchar('unit', { length: 20 }),
  price: numeric('price'),
  ...BaseColumns,
});

// Stock Transactions
export const stock_transactions = pgTable('stock_transactions', {
  id: serial('id').primaryKey(),
  product_id: integer('product_id').references(() => products.id),
  type: varchar('type', { length: 20 }), // IN, OUT, ADJUST
  quantity: numeric('quantity'),
  reference: varchar('reference', { length: 100 }),
  created_by: varchar('created_by', { length: 50 }).default('system'),
  creation_date: timestamp('creation_date').defaultNow(),
});

// Activity Logs
export const activity_logs = pgTable('activity_logs', {
  id: serial('id').primaryKey(),
  module: varchar('module', { length: 50 }),
  action: varchar('action', { length: 50 }),
  reference: varchar('reference', { length: 100 }),
  performed_by: varchar('performed_by', { length: 50 }),
  performed_at: timestamp('performed_at').defaultNow(),
});
