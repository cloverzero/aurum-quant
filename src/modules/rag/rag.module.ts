import { Module } from '@nestjs/common';
import { PersistenceService } from './persistence.service';
import { EmbeddingService } from './embedding.service';

@Module({
  providers: [EmbeddingService, PersistenceService],
  exports: [EmbeddingService, PersistenceService],
})
export class RagModule {}
