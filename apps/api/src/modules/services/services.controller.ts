import {
  Controller, Get, Post, Put, Delete,
  Param, Query, Body, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { CacheControl } from '../../common/decorators/cache-control.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { ServicesService } from './services.service';
import { UpsertServiceDto } from './dto/upsert-service.dto';

@ApiTags('services')
@Controller({ path: 'services', version: '1' })
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @CacheControl(600)
  @Get()
  @ApiOperation({ summary: 'List published services' })
  findAll(@Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz') {
    return this.servicesService.findAll(locale);
  }

  @Public()
  @CacheControl(900)
  @Get(':slug')
  @ApiOperation({ summary: 'Get service by slug' })
  findOne(
    @Param('slug') slug: string,
    @Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz',
  ) {
    return this.servicesService.findBySlug(slug, locale);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Get('admin/all')
  adminList() {
    return this.servicesService.adminList();
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Post()
  create(@Body() dto: UpsertServiceDto) {
    return this.servicesService.create(dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<UpsertServiceDto>) {
    return this.servicesService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.servicesService.remove(id);
  }
}
