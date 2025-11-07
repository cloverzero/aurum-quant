import { OnModuleInit } from '@nestjs/common';
import * as lancedb from '@lancedb/lancedb';
import path from 'path';

export class PersistenceService implements OnModuleInit {
  private dbConn: lancedb.Connection;

  async onModuleInit() {
    this.dbConn = await lancedb.connect(path.resolve('./lancedb'));
  }
}
