import { Module } from "@nestjs/common";
import { ProjectController } from "./project.controller";
import { PorjectService } from "./project.service";
import { ProjectRepository } from "./Repository/project.repository";




@Module({
    controllers:[ProjectController],
    providers:[PorjectService , ProjectRepository]
})

export class ProjectModule{}