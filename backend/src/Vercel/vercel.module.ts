import { Module } from "@nestjs/common";
import { VercelController } from "./vercel.controller";
import { vercelService } from "./vercel.service";
import { VercelRepository } from "./Repositories/vercel.repository";





@Module({
    controllers:[VercelController],
    providers:[vercelService , VercelRepository]
})

export class VercelModule{}