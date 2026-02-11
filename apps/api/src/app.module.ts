import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './db/database.config';

@Module({
  imports: [
    // Load environment variables from .env file
    ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigService available throughout the app
      envFilePath: '.env', // Path to environment file
    }),
    // Configure TypeORM with database settings
    TypeOrmModule.forRootAsync({
      inject: [ConfigService], // Inject ConfigService to access env variables
      useFactory: (configService: ConfigService) =>
        databaseConfig(configService), // Use our database configuration
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
