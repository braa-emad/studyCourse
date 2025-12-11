import { NestFactory, HttpAdapterHost} from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { MyLoggerService } from './my-logger/my-logger.service';
import { allExceptionsFilter } from './all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule/*,{
    bufferLogs: true,
  }*/);

  const { httpAdapter } = app.get(HttpAdapterHost)
  app.useGlobalFilters(new allExceptionsFilter(httpAdapter))
  app.useGlobalPipes(new ValidationPipe())
  app.setGlobalPrefix("api/v1")
  // app.useLogger(app.get(MyLoggerService))
  await app.listen(process.env.PORT ?? 3000);
} // the commented section is for global log logger
bootstrap();
