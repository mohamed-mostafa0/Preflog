import { Body, Controller, Post, ServiceUnavailableException } from "@nestjs/common";
import { createHash, randomBytes } from "node:crypto";

import { PrismaService } from "prisma/prisma.service";
import { type User } from "prisma/generated/prisma/client";
import { UserRole } from "prisma/generated/prisma/enums";
import { Auth, AuthUser } from "src/Common/Decorators/auth.decorator";
import { vercelService } from "./vercel.service";

@Controller("integrations/vercel")
export class VercelController {
    constructor(
        private readonly prisma: PrismaService,
        private readonly vercelService:vercelService
    ) {}

    @Post("connect")
    @Auth([UserRole.USER])
    async connect(@AuthUser() user: User) {
        return this.vercelService.connectVercel(user)
    }

    @Post("callback")
    @Auth([UserRole.USER])
    async callback(
        @AuthUser() user: User,
        @Body("code") code: unknown,
        @Body("state") state: unknown,
    ) {
        return this.vercelService.finishConnection(user.id, code, state);
    }
}