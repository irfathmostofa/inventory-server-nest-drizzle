// src/common/entities/base.entity.ts
import { timestamp, varchar } from 'drizzle-orm/pg-core';

export const BaseColumns = {
  status: varchar('status', { length: 1 }).default('A'),
  created_by: varchar('created_by', { length: 50 }).default('system'),
  creation_date: timestamp('creation_date').defaultNow(),
  last_update: varchar('last_update', { length: 50 }),
  last_update_date: timestamp('last_update_date'),
};
