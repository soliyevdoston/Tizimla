import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Header,
  ParseIntPipe,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { NewsletterService } from './newsletter.service';
import { SubscribeDto } from './dto/subscribe.dto';
import { BroadcastDto } from './dto/broadcast.dto';
import { TestSendDto } from './dto/test-send.dto';

@ApiTags('newsletter')
@Controller('newsletter')
export class NewsletterController {
  constructor(private readonly newsletter: NewsletterService) {}

  @Public()
  @Post('subscribe')
  @Throttle({ default: { limit: 3, ttl: 3_600_000 } })
  @ApiOperation({ summary: 'Subscribe to newsletter' })
  subscribe(@Body() dto: SubscribeDto) {
    return this.newsletter.subscribe(dto);
  }

  @Public()
  @Get('confirm')
  @ApiOperation({ summary: 'Confirm newsletter subscription via token' })
  confirm(@Query('token') token: string) {
    return this.newsletter.confirm(token);
  }

  @Public()
  @Delete('unsubscribe')
  @ApiOperation({ summary: 'Unsubscribe by email' })
  unsubscribe(@Query('email') email: string) {
    return this.newsletter.unsubscribe(email);
  }

  @Get('admin/list')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List subscribers (admin)' })
  adminList(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(50), ParseIntPipe) limit: number,
  ) {
    return this.newsletter.adminList(page, limit);
  }

  @Get('admin/export/csv')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="tizimla-subscribers.csv"')
  @ApiOperation({ summary: 'Tasdiqlangan obunachilarni CSV ko\'rinishda eksport qilish' })
  async exportSubscribers(@Res() res: Response) {
    const csv = await this.newsletter.exportCsv();
    res.send(csv);
  }

  @Post('admin/broadcast')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Tasdiqlangan obunachilarga xat yuborish' })
  broadcast(@Body() dto: BroadcastDto) {
    return this.newsletter.broadcast(dto);
  }

  @Post('admin/test-send')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Bitta emailga [TEST] xat yuborish' })
  testSend(@Body() dto: TestSendDto) {
    return this.newsletter.sendTest(dto);
  }
}
