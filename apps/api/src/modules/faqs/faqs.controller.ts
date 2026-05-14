import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { FaqsService } from './faqs.service';

@ApiTags('faqs')
@Controller({ path: 'faqs', version: '1' })
export class FaqsController {
  constructor(private readonly faqsService: FaqsService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get()
  @ApiOperation({ summary: 'List published FAQs' })
  findAll(@Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz') {
    return this.faqsService.findAll(locale);
  }
}
