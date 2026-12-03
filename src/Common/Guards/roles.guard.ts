import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { ROLES_KEY } from "../Constants/auth.constant";




@Injectable()
export class RoleGuard implements CanActivate {

    constructor(private readonly reflector:Reflector){}

    canActivate(context: ExecutionContext) {
    
        const request = context.switchToHttp().getRequest()
        const role = request.user.role

        const allowedRoles = this.reflector.get(ROLES_KEY ,context.getHandler())
        if(!allowedRoles.includes(role))
            throw new ForbiddenException("Insufficient permissions")

        return true
    }
}