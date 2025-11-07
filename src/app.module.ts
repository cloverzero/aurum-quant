import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { LlmModule } from './modules/llm/llm.module';
import { AppController } from './app.controller';
import { RagModule } from './modules/rag/rag.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LlmModule,
    RagModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
