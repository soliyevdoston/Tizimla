import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { ChatService } from './chat.service';
import { CaptureChatLeadDto, SendMessageDto } from './dto/chat-message.dto';

@ApiTags('chat')
@Controller({ path: 'chat', version: '1' })
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Public()
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Post('message')
  @ApiOperation({ summary: 'Send a chat message and get an AI reply' })
  send(@Body() dto: SendMessageDto) {
    return this.chatService.sendMessage(dto);
  }

  @Public()
  @Throttle({ strict: { limit: 5, ttl: 3_600_000 } })
  @Post('lead')
  @ApiOperation({ summary: 'Capture a lead from the chat widget' })
  captureLead(@Body() dto: CaptureChatLeadDto) {
    return this.chatService.captureLead(dto);
  }
}
