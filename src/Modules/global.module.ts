import { Global, Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { HashingService } from "src/Common/Services/hash.service";
import { TokenService } from "src/Common/Services/token.service";
import { UserRepository } from "src/User/Repositories/user.repository";



@Global()
@Module({
    providers:[TokenService , JwtService , UserRepository , HashingService],
    exports:[TokenService , JwtService , UserRepository , HashingService]
})

export class GlobalModule{}