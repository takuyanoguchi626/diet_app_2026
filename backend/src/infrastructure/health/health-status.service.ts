import { Injectable } from '@nestjs/common';
import { HealthStatus } from '../../domain/health/health-status';
import { HealthStatusPort } from '../../application/health/ports/health-status.port';

@Injectable()
export class HealthStatusService implements HealthStatusPort {
  getStatus(): Promise<HealthStatus> {
    return Promise.resolve({
      name: 'diet-app-backend',
      version: '0.0.1',
      timestamp: new Date().toISOString(),
    });
  }
}
