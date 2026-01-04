import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AnalysisModule } from './analysis/analysis.module';

@Module({
  imports: [
    // Cấu hình để đọc file .env
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    AnalysisModule,
  ],
})
export class AppModule {}