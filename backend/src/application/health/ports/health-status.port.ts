import { HealthStatus } from '../../../domain/health/health-status';

export const HEALTH_STATUS_PORT = Symbol('HEALTH_STATUS_PORT');

export interface HealthStatusPort {
  getStatus(): Promise<HealthStatus>;
}
