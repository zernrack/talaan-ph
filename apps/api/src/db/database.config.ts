import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';

// Load environment variables from .env file (like DATABASE_URL)
config();

/**
 * Base database configuration shared between the app and CLI tools
 * This prevents code duplication and ensures consistency
 */
const baseConfig = {
  // Database type - we're using PostgreSQL
  type: 'postgres' as const,

  // SSL Configuration for secure database connections
  // Production: Use full SSL validation (more secure)
  // Development: Allow self-signed certificates (easier for local dev)
  ssl:
    process.env.NODE_ENV === 'production'
      ? true
      : { rejectUnauthorized: false },

  // Auto-load all entity files (database models)
  // The ** pattern searches in all subdirectories
  entities: [join(__dirname, '../**/*.entity{.ts,.js}')],

  // Location of migration files (database schema changes)
  migrations: [join(__dirname, '../migrations/**/*{.ts,.js}')],

  // Name of the table that tracks which migrations have been run
  migrationsTableName: 'migrations',
};

/**
 * Database configuration for the NestJS application
 * Used in app.module.ts with TypeOrmModule.forRootAsync()
 *
 * @param configService - NestJS service for accessing environment variables
 * @returns Configuration object for TypeORM
 */
export const databaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  ...baseConfig, // Spread operator: copies all properties from baseConfig
  url: configService.get('DATABASE_URL'), // Database connection string from .env
});

/**
 * Database connection for TypeORM CLI tools
 * Used for running migrations via npm scripts like:
 * - npm run migration:generate
 * - npm run migration:run
 *
 * Note: This uses process.env directly because CLI tools don't have
 * access to NestJS's ConfigService
 */
export const AppDataSource = new DataSource({
  ...baseConfig, // Same config as the app
  url: process.env.DATABASE_URL, // Direct access to environment variable
} as DataSourceOptions);
