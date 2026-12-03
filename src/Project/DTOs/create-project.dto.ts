import { Transform } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from "class-validator";






export class CreateProjectDto {

    @Transform(({ value }) =>
        typeof value === "string" ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name:string

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?:string

    @IsString()
    @IsNotEmpty()
    @MaxLength(2048)
    @IsUrl({
        protocols: ["http", "https"],
        require_protocol: true,
        require_tld: false
    })
    baseUrl:string
}