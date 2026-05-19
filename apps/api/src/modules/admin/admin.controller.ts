import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Header,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { AdminService } from './admin.service';
import { QueryLeadsDto } from './dto/query-leads.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { BulkLeadIdsDto } from './dto/bulk-leads.dto';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AdminGuard)
@Controller({ path: 'admin', version: '1' })
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Dashboard totals' })
  stats() {
    return this.adminService.stats();
  }

  @Get('recent-activity')
  @ApiOperation({ summary: 'So\'nggi 5 ta lead, chat sessiya va blog maqolasi' })
  recentActivity() {
    return this.adminService.recentActivity();
  }

  @Get('leads')
  @ApiOperation({ summary: 'List leads (admin)' })
  listLeads(@Query() query: QueryLeadsDto) {
    return this.adminService.listLeads(query);
  }

  @Get('leads/:id')
  @ApiOperation({ summary: 'Get a single lead' })
  getLead(@Param('id') id: string) {
    return this.adminService.getLead(id);
  }

  @Get('leads/:id/events')
  @ApiOperation({ summary: 'Lead timeline (status changes + notes)' })
  leadEvents(@Param('id') id: string) {
    return this.adminService.listLeadEvents(id);
  }

  @Patch('leads/:id')
  @ApiOperation({ summary: 'Update lead status/notes' })
  updateLead(@Param('id') id: string, @Body() dto: UpdateLeadDto) {
    return this.adminService.updateLead(id, dto);
  }

  @Get('chat-sessions')
  @ApiOperation({ summary: 'List chat sessions (admin)' })
  listChatSessions(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.adminService.listChatSessions(page, limit);
  }

  @Get('chat-sessions/:id')
  @ApiOperation({ summary: 'Get a single chat session with messages' })
  getChatSession(@Param('id') id: string) {
    return this.adminService.getChatSession(id);
  }

  @Get('leads/export/csv')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="tizimla-leads.csv"')
  @ApiOperation({ summary: 'Eksport qilingan leadlar (CSV)' })
  async exportLeads(@Res() res: Response) {
    const csv = await this.adminService.exportLeadsCsv();
    res.send(csv);
  }

  @Post('leads/bulk/status')
  @ApiOperation({ summary: 'Bir nechta leadning holatini bir vaqtda yangilash' })
  bulkStatus(@Body() dto: BulkLeadIdsDto) {
    if (!dto.status) throw new BadRequestException('status majburiy');
    return this.adminService.bulkUpdateLeads(dto.ids, dto.status);
  }

  @Delete('leads/bulk')
  @ApiOperation({ summary: 'Bir nechta leadni bir vaqtda o\'chirish' })
  bulkDelete(@Body() dto: BulkLeadIdsDto) {
    return this.adminService.bulkDeleteLeads(dto.ids);
  }
}
