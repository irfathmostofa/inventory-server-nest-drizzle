import { Module, Global } from '@nestjs/common';
import { ActivityLogService } from './services/activity-log.service';
import { RolesGuard } from './guards/roles.guard';

@Global() // Makes services available globally
@Module({
  providers: [ActivityLogService, RolesGuard],
  exports: [ActivityLogService, RolesGuard], // Export for other modules
})
export class CommonModule {}
