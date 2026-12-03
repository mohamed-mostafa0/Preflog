import { Injectable } from "@nestjs/common";
import { Prisma , Project} from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";
import { BaseRepository } from "src/Common/Repositories/base.repository";






@Injectable()
export class ProjectRepository extends BaseRepository<
    Project,
    Prisma.ProjectUncheckedCreateInput,
    Prisma.ProjectUncheckedUpdateInput,
    Prisma.ProjectWhereUniqueInput,
    Prisma.ProjectWhereInput
> {
    constructor(prisma: PrismaService) {
        super(prisma.project);
    }

    async findByOwner(ownerId: string) {
        return this.findMany({ ownerId });
    }
}