import { Injectable } from '@nestjs/common';
import { Prisma, User } from 'prisma/generated/prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { BaseRepository } from 'src/Common/Repositories/base.repository';

@Injectable()
export class UserRepository extends BaseRepository<
    User,
    Prisma.UserCreateInput,
    Prisma.UserUpdateInput,
    Prisma.UserWhereUniqueInput,
    Prisma.UserWhereInput
> {
    constructor(prisma: PrismaService) {
        super(prisma.user);
    }

    async findByEmail(email: string) {
        return this.findUnique({ email });
    }

    async findActiveUsers() {
        return this.findMany({
            isActive: true
        });
    }
}