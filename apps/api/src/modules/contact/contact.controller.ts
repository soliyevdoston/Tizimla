import { Body, Controller, Headers, Ip, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';

@ApiTags('contact')
@Controller({ path: 'contact', version: '1' })
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Public()
  @Throttle({ strict: { limit: 3, ttl: 3_600_000 } })
  @Post()
  @ApiOperation({ summary: 'Submit public contact form' })
  submit(
    @Body() dto: CreateContactDto,
    @Ip() ip: string,
    @Headers('user-agent') userAgent: string,
  ) {
    return this.contactService.submit(dto, { ip, userAgent });
  }
}
