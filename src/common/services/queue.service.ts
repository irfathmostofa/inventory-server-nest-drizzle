// src/common/services/queue.service.ts
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis(
  process.env.REDIS_URL || 'redis://localhost:6379',
);

export const queue = new Queue('default', { connection });

export const addJob = async (name: string, data: any, opts = {}) => {
  await queue.add(name, data, opts);
};
