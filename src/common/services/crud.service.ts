// src/common/services/crud.service.ts
import { db } from '../../db/client';

export class CrudService<T> {
  private table: any;

  constructor(table: any) {
    this.table = table;
  }

  async create(data: any) {
    return db.insert(this.table).values(data).returning();
  }

  async findAll(filters: any = {}, limit = 10, page = 1) {
    let query = db.select().from(this.table);
    if (filters.status)
      query = query.where(this.table.status.eq(filters.status));
    if (filters.search && this.table.name)
      query = query.where(this.table.name.ilike(`%${filters.search}%`));
    query = query.limit(limit).offset((page - 1) * limit);
    return query;
  }

  async findOne(id: number) {
    return db.select().from(this.table).where(this.table.id.eq(id)).get();
  }

  async update(id: number, data: any) {
    return db
      .update(this.table)
      .set(data)
      .where(this.table.id.eq(id))
      .returning();
  }

  async remove(id: number) {
    return db
      .update(this.table)
      .set({ status: 'I' })
      .where(this.table.id.eq(id))
      .returning();
  }
}
