import { Injectable } from "@nestjs/common";
import { Endpoint, Prisma } from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";
import { BaseRepository } from "src/Common/Repositories/base.repository";

@Injectable()
export class EndpointRepository extends BaseRepository<
    Endpoint,
    Prisma.EndpointUncheckedCreateInput,
    Prisma.EndpointUncheckedUpdateInput,
    Prisma.EndpointWhereUniqueInput,
    Prisma.EndpointWhereInput
> {
    constructor(prisma: PrismaService) {
        super(prisma.endpoint);
    }
}