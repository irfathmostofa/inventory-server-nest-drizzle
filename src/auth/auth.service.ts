// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { db } from '../db/client';
import { users } from '../db/schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(username: string, password: string, role: string) {
    const hash = await bcrypt.hash(password, 10);
    const result = await db
      .insert(users)
      .values({ username, password: hash, role })
      .returning();
    return result[0];
  }

  async login(username: string, password: string) {
    const user = await db
      .select()
      .from(users)
      .where(users.username.eq(username))
      .get();
    if (!user) throw new Error('User not found');
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Invalid password');

    const token = this.jwtService.sign({
      id: user.id,
      username: user.username,
      role: user.role,
    });
    return token;
  }
}
