import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type CurrentUserPayload = { id: string; email: string; role: string };

export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): CurrentUserPayload => {
    return ctx.switchToHttp().getRequest().user;
  },
);
