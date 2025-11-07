import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class LlmClientService {
  private readonly openaiClient: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this.openaiClient = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
      baseURL: this.configService.get<string>('OPENAI_BASE_URL'),
    });
  }
  async chat(prompt: string) {
    const model = this.configService.get<string>('OPENAI_MODEL')!;
    const response = await this.openaiClient.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content:
            'You are a professional investment advisor focusing on China and Hong Kong funds and gold.',
        },
        { role: 'user', content: prompt },
      ],
    });
    return response.choices[0].message.content;
  }
}
