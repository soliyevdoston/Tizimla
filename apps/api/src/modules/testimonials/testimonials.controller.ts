import {
  Controller, Get, Post, Put, Delete,
  Query, Param, Body, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { CacheControl } from '../../common/decorators/cache-control.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { TestimonialsService } from './testimonials.service';

@ApiTags('testimonials')
@Controller({ path: 'testimonials', version: '1' })
export class TestimonialsController {
  constructor(private readonly testimonialsService: TestimonialsService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @CacheControl(900)
  @Get()
  @ApiOperation({ summary: 'List published testimonials' })
  findAll(@Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz') {
    return this.testimonialsService.findAll(locale);
  }

  @UseGuards(JwtAuthGuard, AdminGuard) @ApiBearerAuth()
  @Get('admin/all')
  adminList() { return this.testimonialsService.adminList(); }

  @UseGuards(JwtAuthGuard, AdminGuard) @ApiBearerAuth()
  @Post()
  create(@Body() body: Record<string, unknown>) { return this.testimonialsService.create(body as any); }

  @UseGuards(JwtAuthGuard, AdminGuard) @ApiBearerAuth()
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.testimonialsService.update(id, body as any);
  }

  @UseGuards(JwtAuthGuard, AdminGuard) @ApiBearerAuth()
  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) { return this.testimonialsService.remove(id); }
}
