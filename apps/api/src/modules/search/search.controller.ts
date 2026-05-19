import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { CacheControl } from '../../common/decorators/cache-control.decorator';
import { SearchService } from './search.service';

@ApiTags('search')
@Controller('search')
export class SearchController {
  constructor(private readonly search: SearchService) {}

  @Public()
  @Get()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @CacheControl(60)
  @ApiOperation({ summary: 'Full-text search across projects, blog posts, and services' })
  @ApiQuery({ name: 'q', required: true })
  @ApiQuery({ name: 'locale', required: false, enum: ['uz', 'ru', 'en'] })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  query(
    @Query('q') q: string,
    @Query('locale') locale?: string,
    @Query('limit') limit?: string,
  ) {
    return this.search.search(
      q ?? '',
      (locale as 'uz' | 'ru' | 'en' | undefined) ?? 'uz',
      limit ? Math.min(20, parseInt(limit, 10)) : 10,
    );
  }
}
