import { Module } from "@nestjs/common";
import { PrismaModule } from "prisma/prisma.module";
import { ProjectModule } from "src/Project/project.module";
import { EndpointController } from "./endpoint.controller";
import { EndpointService } from "./endpoint.service";
import { EndpointRepository } from "./Repositories/endpoint.repository";

@Module({
    imports: [
        PrismaModule,
        ProjectModule
    ],
    controllers: [EndpointController],
    providers: [
        EndpointService,
        EndpointRepository
    ],
    exports: [EndpointRepository]
})
export class EndpointModule {}