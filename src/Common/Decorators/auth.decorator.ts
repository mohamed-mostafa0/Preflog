import { applyDecorators, createParamDecorator , ExecutionContext, SetMetadata, UseGuards} from "@nestjs/common";
import { RoleGuard } from "../Guards/roles.guard";
import { AuthGuard } from "../Guards/auth.guard";
import { UserRole } from "prisma/generated/prisma/enums";
import { ROLES_KEY } from "../Constants/auth.constant";




export const AuthUser = createParamDecorator(
    (data , context:ExecutionContext)=>{
        const request = context.switchToHttp().getRequest()
        return request.user
    }
)

export const Roles = (roles:UserRole[])=>{
    return SetMetadata(ROLES_KEY , roles)
}

export function Auth(roles:UserRole[]){

    return applyDecorators(
        UseGuards(AuthGuard , RoleGuard),
        Roles(roles)
    )
}