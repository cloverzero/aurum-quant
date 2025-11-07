import { Controller, Post } from '@nestjs/common';
import { LlmClientService } from './modules/llm/llm-client.service';
import { EmbeddingService } from './modules/rag/embedding.service';

@Controller()
export class AppController {
  constructor(
    private readonly llmClientService: LlmClientService,
    private readonly embeddingService: EmbeddingService,
  ) {}

  @Post('hello')
  getHello(): string {
    this.llmClientService
      .chat('What is the current price of gold?')
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.error(err);
      });
    return 'ok';
  }

  @Post('embed')
  async embed() {
    const res = await this.embeddingService.embed('中国的首都是北京');
    console.debug(res);
    return 'ok';
  }
}
