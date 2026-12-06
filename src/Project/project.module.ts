import { Module } from "@nestjs/common";
import { PrismaModule } from "prisma/prisma.module";
import { ProjectController } from "src/Project/project.controller";
import { ProjectService } from "src/Project/project.service";
import { ProjectRepository } from "src/Project/Repository/project.repository";


@Module({
    imports: [PrismaModule],
    providers: [
        ProjectService,
        ProjectRepository
    ],
    controllers: [ProjectController],
    exports: [ProjectRepository]
})
export class ProjectModule {}