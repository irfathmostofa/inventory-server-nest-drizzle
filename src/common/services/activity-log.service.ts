// src/common/services/activity-log.service.ts
import { Injectable } from '@nestjs/common';
import { db } from '../../db/client';
import { activity_logs } from '../../db/schema';

@Injectable()
export class ActivityLogService {
  async log(
    module: string,
    action: string,
    reference: string,
    performed_by: string,
  ) {
    return db.insert(activity_logs).values({
      module,
      action,
      reference,
      performed_by,
    });
  }
}
