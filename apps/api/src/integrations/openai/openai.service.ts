import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenAIService implements OnModuleInit {
  private readonly logger = new Logger(OpenAIService.name);
  private client?: OpenAI;
  private chatModel = 'gpt-4o-mini';
  private embeddingModel = 'text-embedding-3-small';

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const apiKey = this.config.get<string>('OPENAI_API_KEY');
    this.chatModel = this.config.get<string>('OPENAI_MODEL') ?? this.chatModel;
    this.embeddingModel = this.config.get<string>('OPENAI_EMBEDDING_MODEL') ?? this.embeddingModel;

    if (!apiKey) {
      this.logger.warn('OpenAI disabled — set OPENAI_API_KEY');
      return;
    }
    this.client = new OpenAI({ apiKey });
    this.logger.log(`OpenAI ready · model=${this.chatModel} embed=${this.embeddingModel}`);
  }

  isReady(): boolean {
    return !!this.client;
  }

  async chat(
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  ): Promise<string> {
    if (!this.client) {
      return 'AI hozir o\'chirilgan. Iltimos, formani to\'ldiring — menejerimiz tez bog\'lanadi.';
    }
    const res = await this.client.chat.completions.create({
      model: this.chatModel,
      messages,
      temperature: 0.6,
      max_tokens: 400,
    });
    return res.choices[0]?.message?.content ?? '';
  }

  async embed(text: string): Promise<number[]> {
    if (!this.client) return [];
    const res = await this.client.embeddings.create({
      model: this.embeddingModel,
      input: text,
    });
    return res.data[0]?.embedding ?? [];
  }
}
