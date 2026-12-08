import { BadRequestException, ConflictException, Injectable, NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import { ProjectRepository } from "./Repository/project.repository";
import { CreateProjectDto } from "./DTOs/create-project.dto";
import { Prisma, User } from "prisma/generated/prisma/client";
import { URL } from "node:url";
import { UpdateProjectDto } from "./DTOs/update-project.dto";
import { isIP } from "node:net";
import { Resolver } from "node:dns/promises";
import { randomBytes } from "node:crypto";





@Injectable()
export class ProjectService {
    constructor(private readonly projectRepo:ProjectRepository){}


    async createProject(body:CreateProjectDto , user:User){
        const {baseUrl , name , description} = body

        const project = await this.projectRepo.create({name , baseUrl:this.normalizeBaseUrl(baseUrl) , description , ownerId:user.id})

        return {project}
    }

    async getProjects(ownerId: string) {
        const projects = await this.projectRepo.findMany({
            ownerId
        });

        return { projects };
    }

    async getProject(id: string, ownerId: string) {

        const project = await this.projectRepo.findUnique({
            id,
            ownerId
        });

        if(!project) throw new NotFoundException("Porject not found")

        return { project };
    }

    async updateProject( id: string, body: UpdateProjectDto, ownerId: string ) {
        const { name, description, baseUrl } = body;

        const data: Prisma.ProjectUncheckedUpdateInput = {};

        if (name !== undefined) {
            data.name = name;
        }

        if (description !== undefined) {
            data.description = description;
        }

        if (baseUrl !== undefined) {
            data.baseUrl = this.normalizeBaseUrl(baseUrl);
        }

        const updatedProject = await this.projectRepo.update(
            { id, ownerId },
            data
        );

        return {
            message: "Project updated successfully",
            project: updatedProject
        };
    }

    async deleteProject( id: string, ownerId: string ) {

        await this.projectRepo.delete({
            id,
            ownerId
        });

        return {
            message: "Project deleted successfully"
        };
    }

    private normalizeBaseUrl(baseUrl: string): string {
        let url: URL;

        try {
            url = new URL(baseUrl);
        } catch {
            throw new BadRequestException("Invalid URL");
        }

        if (
            !["http:", "https:"].includes(url.protocol) ||
            url.username ||
            url.password ||
            url.search ||
            url.hash
        ) {
            throw new BadRequestException("Invalid base URL");
        }

        return url.href.replace(/\/+$/, "");
    }
}