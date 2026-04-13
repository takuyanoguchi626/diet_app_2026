import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLSchema } from 'graphql';
import { GRAPHQL_SCHEMA } from './presentation/graphql/graphql-schema.token';
import { GraphqlSchemaModule } from './presentation/graphql/graphql-schema.module';

@Module({
  imports: [
    GraphqlSchemaModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [GraphqlSchemaModule],
      inject: [GRAPHQL_SCHEMA],
      useFactory: (schema: GraphQLSchema) => ({
        schema,
        path: '/graphql',
      }),
    }),
  ],
})
export class AppModule {}
