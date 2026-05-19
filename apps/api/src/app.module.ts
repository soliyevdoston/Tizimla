import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import * as Joi from 'joi';

import { PrismaModule } from './prisma/prisma.module';
import { TelegramModule } from './integrations/telegram/telegram.module';
import { EmailModule } from './integrations/email/email.module';
import { OpenAIModule } from './integrations/openai/openai.module';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ServicesModule } from './modules/services/services.module';
import { TestimonialsModule } from './modules/testimonials/testimonials.module';
import { FaqsModule } from './modules/faqs/faqs.module';
import { ContactModule } from './modules/contact/contact.module';
import { LeadsModule } from './modules/leads/leads.module';
import { ChatModule } from './modules/chat/chat.module';
import { BlogModule } from './modules/blog/blog.module';
import { UploadsModule } from './modules/uploads/uploads.module';
import { NewsletterModule } from './modules/newsletter/newsletter.module';
import { SearchModule } from './modules/search/search.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'staging', 'production', 'test')
          .default('development'),
        PORT: Joi.number().default(3001),
        DATABASE_URL: Joi.string().required(),
        WEB_ORIGIN: Joi.string().default('http://localhost:3000'),
        JWT_SECRET: Joi.string().min(16).optional(),
      }),
    }),

    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1_000, limit: 5 },
      { name: 'default', ttl: 60_000, limit: 60 },
      { name: 'strict', ttl: 3_600_000, limit: 10 },
    ]),

    PrismaModule,
    TelegramModule,
    EmailModule,
    OpenAIModule,
    HealthModule,
    AuthModule,
    AdminModule,
    ProjectsModule,
    ServicesModule,
    TestimonialsModule,
    FaqsModule,
    ContactModule,
    LeadsModule,
    ChatModule,
    BlogModule,
    UploadsModule,
    NewsletterModule,
    SearchModule,
    WebhooksModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
