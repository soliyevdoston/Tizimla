import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BlogService } from './blog.service';
import { QueryPostsDto } from './dto/query-posts.dto';
import { UpsertPostDto } from './dto/upsert-post.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { Public } from '../../common/decorators/public.decorator';
import { CacheControl } from '../../common/decorators/cache-control.decorator';

@ApiTags('blog')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Public()
  @CacheControl(300)
  @Get()
  findAll(@Query() query: QueryPostsDto) {
    return this.blogService.findAll(query);
  }

  @Public()
  @CacheControl(600)
  @Get(':slug')
  findOne(
    @Param('slug') slug: string,
    @Query('locale') locale?: 'uz' | 'ru' | 'en',
  ) {
    return this.blogService.findOne(slug, locale);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Get('admin/all')
  adminList() {
    return this.blogService.adminList();
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Post()
  create(@Body() dto: UpsertPostDto) {
    return this.blogService.create(dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<UpsertPostDto>) {
    return this.blogService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.blogService.remove(id);
  }
}
