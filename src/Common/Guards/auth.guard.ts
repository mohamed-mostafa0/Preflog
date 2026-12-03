import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { TokenService } from "../Services/token.service";
import { UserRepository } from "src/User/Repositories/user.repository";





@Injectable()
export class AuthGuard implements CanActivate{
    constructor(
        private readonly tokenService:TokenService,
        private readonly userRepo:UserRepository
    ){}
    async canActivate(context: ExecutionContext) {
        const request = context.switchToHttp().getRequest()

        const {headers:{authorization}} = request
        if(!authorization) throw new BadRequestException("Login first")

        let verifiedData:{id:string}
        try{
            verifiedData = this.tokenService.verifyToken(authorization , {secret:process.env.ACCESS_SECRET})
        }catch{
            throw new UnauthorizedException("Invalid or expired token")
        }

        const user = await this.userRepo.findUnique({id:verifiedData.id})
        if(!user || !user.isActive) throw new UnauthorizedException("Account unavailable")

        request.user = user

        return true

    }
}