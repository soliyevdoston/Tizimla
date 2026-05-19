import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  HealthCheck,
  HealthCheckService,
  PrismaHealthIndicator,
} from '@nestjs/terminus';
import Redis from 'ioredis';
import { PrismaService } from '../../prisma/prisma.service';
import { Public } from '../../common/decorators/public.decorator';

const STARTED_AT = Date.now();

@ApiTags('health')
@Controller({ path: 'health', version: '1' })
export class HealthController {
  private redis?: Redis;

  constructor(
    private readonly health: HealthCheckService,
    private readonly prismaIndicator: PrismaHealthIndicator,
    private readonly prisma: PrismaService,
  ) {
    const redisUrl = process.env.REDIS_URL;
    if (redisUrl) {
      this.redis = new Redis(redisUrl, {
        lazyConnect: true,
        maxRetriesPerRequest: 1,
        connectTimeout: 1500,
      });
    }
  }

  @Public()
  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Liveness + bog\'liqliklar tekshiruvi' })
  check() {
    return this.health.check([
      () => this.prismaIndicator.pingCheck('database', this.prisma),
      async () => {
        if (!this.redis) return { redis: { status: 'up', note: 'not configured' } };
        try {
          const pong = await this.redis.ping();
          return { redis: { status: pong === 'PONG' ? 'up' : 'down' } };
        } catch (err) {
          return { redis: { status: 'down', message: (err as Error).message } };
        }
      },
    ]);
  }

  @Public()
  @Get('live')
  @ApiOperation({ summary: 'Bog\'liqliklarsiz tezkor liveness (k8s)' })
  live() {
    return { status: 'ok' };
  }

  @Public()
  @Get('info')
  @ApiOperation({ summary: 'Servis ma\'lumotlari (uptime, version, memory)' })
  info() {
    const uptimeMs = Date.now() - STARTED_AT;
    const mem = process.memoryUsage();
    return {
      service: 'tizimla-api',
      version: process.env.npm_package_version ?? '0.0.1',
      env: process.env.NODE_ENV ?? 'development',
      node: process.version,
      uptime: {
        ms: uptimeMs,
        human: humanDuration(uptimeMs),
      },
      memory: {
        rssMB: +(mem.rss / 1024 / 1024).toFixed(1),
        heapUsedMB: +(mem.heapUsed / 1024 / 1024).toFixed(1),
        heapTotalMB: +(mem.heapTotal / 1024 / 1024).toFixed(1),
      },
      timestamp: new Date().toISOString(),
    };
  }
}

function humanDuration(ms: number): string {
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts: string[] = [];
  if (d) parts.push(`${d}d`);
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  parts.push(`${sec}s`);
  return parts.join(' ');
}
