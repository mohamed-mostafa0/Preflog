import {
    Body,
    Controller,
    HttpCode,
    HttpStatus,
    Post
} from "@nestjs/common";

import { AuthService } from "./auth.service";
import { RegisterDto } from "./DTOs/register.dto";
import { LoginDto } from "./DTOs/login.dto";

@Controller("auth")
export class AuthController {

    constructor(
        private readonly authService: AuthService
    ) {}

    @Post("register")
    register(@Body() body: RegisterDto) {
        return this.authService.register(body);
    }

    @Post("login")
    @HttpCode(200)
    login(@Body() body: LoginDto) {
        return this.authService.login(body);
    }
}