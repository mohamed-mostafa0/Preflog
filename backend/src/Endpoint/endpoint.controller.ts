
import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post
} from "@nestjs/common";

import { EndpointService } from "./endpoint.service";
import { CreateEndpointDto } from "./DTOs/create-endpoint.dto";
import { UpdateEndpointDto } from "./DTOs/update-endpoint.dto";

import { Auth , AuthUser } from "src/Common/Decorators/auth.decorator";

import { UserRole } from "prisma/generated/prisma/enums";
import { type User } from "prisma/generated/prisma/client";

@Controller()

export class EndpointController {

    constructor(
        private readonly endpointService: EndpointService
    ) {}


    @Post("projects/:projectId/endpoints")
    @Auth([UserRole.USER])
    createEndpoint(
        @Param("projectId") projectId: string,
        @Body() body: CreateEndpointDto,
        @AuthUser() user:User
    ) {
        return this.endpointService.createEndpoint(
            projectId,
            body,
            user.id
        );
    }


    @Get("projects/:projectId/endpoints")
    @Auth([UserRole.USER])
    getEndpoints(
        @Param("projectId") projectId: string,
        @AuthUser() user: User
    ) {
        return this.endpointService.getEndpoints(
            projectId,
            user.id
        );
    }


    @Get("endpoints/:id")
    @Auth([UserRole.USER])
    getEndpoint(
        @Param("id") id: string,
        @AuthUser() user: User
    ) {
        return this.endpointService.getEndpoint(
            id,
            user.id
        );
    }


    @Patch("endpoints/:id")
    @Auth([UserRole.USER])
    updateEndpoint(
        @Param("id") id: string,
        @Body() body: UpdateEndpointDto,
        @AuthUser() user: User
    ) {
        return this.endpointService.updateEndpoint(
            id,
            body,
            user.id
        );
    }


    @Delete("endpoints/:id")
    @Auth([UserRole.USER])
    deleteEndpoint(
        @Param("id") id: string,
        @AuthUser() user: User
    ) {
        return this.endpointService.deleteEndpoint(
            id,
            user.id
        );
    }
}
