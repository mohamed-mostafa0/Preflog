import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsEnum,
    IsInt,
    Min,
    Max,
    MaxLength,
    Matches
} from "class-validator";

import { HttpMethod } from "prisma/generated/prisma/enums";

export class CreateEndpointDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(2048)
    @Matches(/^\/(?!\/)/, {
        message: "Path must start with a single forward slash"
    })
    path: string;

    @IsEnum(HttpMethod)
    method: HttpMethod;

    @IsOptional()
    @IsInt()
    @Min(100)
    @Max(599)
    expectedStatusCode?: number;

    @IsOptional()
    @IsInt()
    @Min(100)
    @Max(30000)
    timeout?: number;
}