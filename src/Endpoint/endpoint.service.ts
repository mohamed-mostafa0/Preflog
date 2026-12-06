
import {
    BadRequestException,
    Injectable,
    NotFoundException
} from "@nestjs/common";

import { ProjectRepository } from "src/Project/Repository/project.repository";
import { CreateEndpointDto } from "./DTOs/create-endpoint.dto";
import { UpdateEndpointDto } from "./DTOs/update-endpoint.dto";
import { Prisma } from "prisma/generated/prisma/client";
import { EndpointRepository } from "./Repositories/endpoint.repository";

@Injectable()
export class EndpointService {

    constructor(
        private readonly endpointRepo: EndpointRepository,
        private readonly projectRepo: ProjectRepository
    ) {}


    async createEndpoint(projectId: string, body: CreateEndpointDto, ownerId: string) {
        await this.validateProjectOwnership(
            projectId,
            ownerId
        );

        const {
            name,
            description,
            path,
            method,
            expectedStatusCode,
            timeout
        } = body;

        this.validatePath(path);

        const endpoint = await this.endpointRepo.create({
            name,
            description,
            path,
            method,
            expectedStatusCode: expectedStatusCode ?? 200,
            timeout: timeout ?? 5000,
            projectId
        });

        return {
            message: "Endpoint created successfully",
            endpoint
        };
    }



    async getEndpoints(projectId: string, ownerId: string ) {
        await this.validateProjectOwnership(
            projectId,
            ownerId
        );

        const endpoints = await this.endpointRepo.findMany({
            projectId,
            project: {
                ownerId
            }
        });

        return { endpoints };
    }



    async getEndpoint(id: string, ownerId: string) {

        const endpoint = await this.endpointRepo.findUnique({
            id,
            project:{
                ownerId
            }
        });

        if (!endpoint) {
            throw new NotFoundException("Endpoint not found");
        }

        return { endpoint };
    }



    async updateEndpoint(
        id: string,
        body: UpdateEndpointDto,
        ownerId: string
    ) {
        const {
            name,
            description,
            path,
            method,
            expectedStatusCode,
            timeout
        } = body;

        const data: Prisma.EndpointUncheckedUpdateInput = {};

        if (name !== undefined) {
            data.name = name;
        }

        if (description !== undefined) {
            data.description = description;
        }

        if (path !== undefined) {
            this.validatePath(path);
            data.path = path;
        }

        if (method !== undefined) {
            data.method = method;
        }

        if (expectedStatusCode !== undefined) {
            if (expectedStatusCode === null) {
                throw new BadRequestException(
                    "Invalid expected status code"
                );
            }

            data.expectedStatusCode = expectedStatusCode;
        }

        if (timeout !== undefined) {
            if (timeout === null) {
                throw new BadRequestException("Invalid timeout");
            }

            data.timeout = timeout;
        }

        if (Object.keys(data).length === 0) {
            throw new BadRequestException(
                "No fields provided for update"
            );
        }

        const endpoint = await this.endpointRepo.update(
            {
                id,
                project: {
                    ownerId
                }
            },
            data
        );

        return {
            message: "Endpoint updated successfully",
            endpoint
        };
    }



    async deleteEndpoint(id: string, ownerId: string) {

        await this.endpointRepo.delete({
            id,
            project: {
                ownerId
            }
        });

        return {
            message: "Endpoint deleted successfully"
        };
    }



    private async validateProjectOwnership(
        projectId: string,
        ownerId: string
    ) {
        const project = await this.projectRepo.findUnique({
            id: projectId,
            ownerId
        });

        if (!project) {
            throw new NotFoundException("Project not found");
        }

        return project;
    }



    private validatePath(path: string): void {

        if (
            typeof path !== "string" ||
            !path.startsWith("/") ||
            path.startsWith("//") ||
            path.includes("\\") ||
            path.includes("#") ||
            /[\s\x00-\x1F\x7F]/.test(path)
        ) {
            throw new BadRequestException(
                "Invalid endpoint path"
            );
        }
    }
}
