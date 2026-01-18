import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  // Enable CORS để Client (Next.js) gọi được API
  app.enableCors()

  // Kích hoạt Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Loại bỏ property thừa
    }),
  )

  await app.listen(process.env.PORT ?? 3000)
  console.log(`Application is running on: ${await app.getUrl()}`)
}
bootstrap()
