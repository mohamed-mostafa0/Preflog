import { Injectable } from '@nestjs/common';
import { Prisma, User, VercelConnectState } from 'prisma/generated/prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { BaseRepository } from 'src/Common/Repositories/base.repository';

@Injectable()
export class VercelRepository extends BaseRepository<
    VercelConnectState,
    Prisma.VercelConnectStateCreateInput,
    Prisma.VercelConnectStateUpdateInput,
    Prisma.VercelConnectStateWhereUniqueInput,
    Prisma.VercelConnectStateWhereInput
> {
    constructor(private readonly prisma: PrismaService) {
        super(prisma.vercelConnectState);
    }

    async consumeState(stateHash: string, userId: string) {
    const { count } = await this.prisma.vercelConnectState.deleteMany({
        where: {
            stateHash,
            userId,
            expiresAt: { gt: new Date() },
        },
    });

    return count === 1;
}

async saveInstallation(installationId: string, userId: string, teamId: string | null) {
    return this.prisma.vercelInstallation.upsert({
        where: { installationId, userId },
        create: { installationId, userId, teamId },
        update: { teamId },
    });
}
}