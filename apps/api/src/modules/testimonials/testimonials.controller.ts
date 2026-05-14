import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { TestimonialsService } from './testimonials.service';

@ApiTags('testimonials')
@Controller({ path: 'testimonials', version: '1' })
export class TestimonialsController {
  constructor(private readonly testimonialsService: TestimonialsService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get()
  @ApiOperation({ summary: 'List published testimonials' })
  findAll(@Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz') {
    return this.testimonialsService.findAll(locale);
  }
}
