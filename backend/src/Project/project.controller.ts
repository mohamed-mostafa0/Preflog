import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { Auth, AuthUser } from "src/Common/Decorators/auth.decorator";
import { UserRole } from "prisma/generated/prisma/enums";
import { type User } from "prisma/generated/prisma/client";
import { ProjectService } from "./project.service";
import { CreateProjectDto } from "./DTOs/create-project.dto";
import { UpdateProjectDto } from "./DTOs/update-project.dto";








@Controller("/project")
export class ProjectController {
    constructor(
        private readonly projectService:ProjectService
    
    ){}

    @Post("")
    @Auth([UserRole.USER])
    createPorject(
        @Body() body:CreateProjectDto,
        @AuthUser() user:User
    ){
        return this.projectService.createProject(body , user)
    }

    @Get()
    @Auth([UserRole.USER])
    getProjects(@AuthUser() user:User) {
        return this.projectService.getProjects(user.id);
    }

    @Get(":id")
    @Auth([UserRole.USER])
    getProject(
        @Param("id") id: string,
        @AuthUser() user: User
    ) {
        return this.projectService.getProject(id, user.id);
    }
    
    @Patch(":id")
    @Auth([UserRole.USER])
    updateProject(
        @Param("id") id: string,
        @Body() body: UpdateProjectDto,
        @AuthUser() user: User
    ) {
        return this.projectService.updateProject(
            id,
            body,
            user.id
        );
    }

    @Delete(":id")
    @Auth([UserRole.USER])
    deleteProject(
        @Param("id") id: string,
        @AuthUser() user: User
    ) {
        return this.projectService.deleteProject(
            id,
            user.id
        );
    }
}