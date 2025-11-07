import { InferenceClient } from '@huggingface/inference';

const MODEL_NAME = 'sentence-transformers/all-MiniLM-L6-v2';

export class EmbeddingService {
  private hfInferenceClient: InferenceClient;

  constructor() {
    const token = process.env.HUGGINGFACE_TOKEN!;
    this.hfInferenceClient = new InferenceClient(token);
  }

  async embed(text: string) {
    const response = await this.hfInferenceClient.featureExtraction({
      model: MODEL_NAME,
      inputs: text,
    });
    return response;
  }
}
