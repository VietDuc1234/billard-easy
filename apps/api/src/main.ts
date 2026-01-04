import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Bật CORS để Frontend (port 3000) gọi được API (port 3001)
  app.enableCors({
    origin: 'http://localhost:3000', 
  });

  await app.listen(3001);
  console.log(`🎱 Billiards Engine is running on: http://localhost:3001`);
}
bootstrap();