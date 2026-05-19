import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { CacheControl } from '../../common/decorators/cache-control.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { ProjectsService } from './projects.service';
import { QueryProjectsDto } from './dto/query-projects.dto';
import { UpsertProjectDto } from './dto/upsert-project.dto';

@ApiTags('projects')
@Controller({ path: 'projects', version: '1' })
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @CacheControl(300)
  @Get()
  @ApiOperation({ summary: 'List published projects' })
  findAll(@Query() query: QueryProjectsDto) {
    return this.projectsService.findAll(query);
  }

  @Public()
  @CacheControl(600)
  @Get(':slug')
  @ApiOperation({ summary: 'Get project by slug' })
  findOne(
    @Param('slug') slug: string,
    @Query('locale') locale: 'uz' | 'ru' | 'en' = 'uz',
  ) {
    return this.projectsService.findBySlug(slug, locale);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Get('admin/all')
  adminList() {
    return this.projectsService.adminList();
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Post()
  create(@Body() dto: UpsertProjectDto) {
    return this.projectsService.create(dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<UpsertProjectDto>) {
    return this.projectsService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }
}
