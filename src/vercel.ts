import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { vercelAdapter } from '@vercel/node';

module.exports = vercelAdapter(async (req: any, res: any) => {
  const app = await NestFactory.create(AppModule, new (req as any).constructor.Response());
  
  app.enableCors();
  
  const port = process.env.PORT || 3001;
  await app.listen(port);
  
  const server = app.getHttpServer();
  server.emit('request', req);
});
