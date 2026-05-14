import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { ServicesService } from './services.service';

@ApiTags('services')
@Controller({ path: 'services', version: '1' })
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get()
  @ApiOperation({ summary: 'List published services' })
  findAll(@Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz') {
    return this.servicesService.findAll(locale);
  }

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Get service by slug' })
  findOne(
    @Param('slug') slug: string,
    @Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz',
  ) {
    return this.servicesService.findBySlug(slug, locale);
  }
}
