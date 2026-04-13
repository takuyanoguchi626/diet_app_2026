import { Module } from '@nestjs/common';
import { GetHealthStatusUseCase } from '../../application/health/use-cases/get-health-status.use-case';
import {
  HEALTH_STATUS_PORT,
} from '../../application/health/ports/health-status.port';
import { HealthStatusService } from '../../infrastructure/health/health-status.service';
import { buildAppSchema } from './schema.builder';
import { GRAPHQL_SCHEMA } from './graphql-schema.token';

@Module({
  providers: [
    HealthStatusService,
    GetHealthStatusUseCase,
    {
      provide: HEALTH_STATUS_PORT,
      useExisting: HealthStatusService,
    },
    {
      provide: GRAPHQL_SCHEMA,
      inject: [GetHealthStatusUseCase],
      useFactory: buildAppSchema,
    },
  ],
  exports: [GRAPHQL_SCHEMA],
})
export class GraphqlSchemaModule {}
