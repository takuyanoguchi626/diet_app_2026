import SchemaBuilder from '@pothos/core';
import { GraphQLSchema } from 'graphql';
import { GetHealthStatusUseCase } from '../../application/health/use-cases/get-health-status.use-case';

type GraphqlContext = object;

const builder = new SchemaBuilder<{ Context: GraphqlContext }>({});

const HealthStatusRef = builder.objectRef<{
  name: string;
  version: string;
  timestamp: string;
}>('HealthStatus');

HealthStatusRef.implement({
  fields: (t) => ({
    name: t.exposeString('name'),
    version: t.exposeString('version'),
    timestamp: t.exposeString('timestamp'),
  }),
});

export const buildAppSchema = (
  getHealthStatusUseCase: GetHealthStatusUseCase,
): GraphQLSchema => {
  builder.queryType({
    fields: (t) => ({
      health: t.field({
        type: HealthStatusRef,
        resolve: () => getHealthStatusUseCase.execute(),
      }),
    }),
  });

  return builder.toSchema();
};
