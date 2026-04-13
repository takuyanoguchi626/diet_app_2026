import { Inject, Injectable } from '@nestjs/common';
import {
  HEALTH_STATUS_PORT,
} from '../ports/health-status.port';
import type { HealthStatusPort } from '../ports/health-status.port';

@Injectable()
export class GetHealthStatusUseCase {
  constructor(
    @Inject(HEALTH_STATUS_PORT)
    private readonly healthStatusPort: HealthStatusPort,
  ) {}

  execute() {
    return this.healthStatusPort.getStatus();
  }
}
