
import {
    BadRequestException,
    ConflictException,
    Injectable,
    UnauthorizedException
} from "@nestjs/common";

import { ConfigService } from "@nestjs/config";
import { Prisma, User } from "prisma/generated/prisma/client";
import { UserRepository } from "src/User/Repositories/user.repository";
import { TokenService } from "src/Common/Services/token.service";
import { RegisterDto } from "./DTOs/register.dto";
import { LoginDto } from "./DTOs/login.dto";
import { HashingService } from "src/Common/Services/hash.service";

@Injectable()
export class AuthService {

    constructor(
        private readonly userRepo: UserRepository,
        private readonly hashingService: HashingService,
        private readonly tokenService: TokenService,
        private readonly configService: ConfigService
    ) {}

    async register(body: RegisterDto) {

        const { firstName, lastName, password, email } = body;

        const existingUser =
            await this.userRepo.findByEmail(email);

        if (existingUser) {
            throw new ConflictException("Email already exists");
        }

        const passwordHash =
            await this.hashingService.hash(password);

        try {
            const user = await this.userRepo.create({
                firstName,
                lastName,
                email,
                password:passwordHash
            });

            return {
                message: "Account created successfully",
                user
            };

        } catch (error) {

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002"
            ) {
                throw new ConflictException("Email already exists");
            }

            throw error;
        }
    }

    async login(body: LoginDto) {

        const { email, password } = body;

        const user = await this.userRepo.findByEmail(email);

        if (!user) {
            throw new UnauthorizedException(
                "Invalid email or password"
            );
        }

        const isPasswordValid =
            await this.hashingService.compare(
                password,
                user.password
            );

        if (!isPasswordValid || !user.isActive) {
            throw new UnauthorizedException(
                "Invalid email or password"
            );
        }

        const accessToken = this.tokenService.generateToken(
            {
                id: user.id
            },
            {
                secret:process.env.ACCESS_SECRET,
                expiresIn:"1h",
            }
        );

        return {
            message: "Login successful",
            accessToken,
            user
        };
    }


}
