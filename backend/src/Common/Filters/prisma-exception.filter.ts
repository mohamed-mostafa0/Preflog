
import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpStatus,
    Logger
} from "@nestjs/common";

import { Prisma } from "prisma/generated/prisma/client";
import { Response, Request } from "express";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {

    private readonly logger = new Logger(
        PrismaExceptionFilter.name
    );

    catch(
        exception: Prisma.PrismaClientKnownRequestError,
        host: ArgumentsHost
    ) {
        const context = host.switchToHttp();
        const response = context.getResponse<Response>();
        const request = context.getRequest<Request>();

        let status: number;
        let message: string;

        switch (exception.code) {

            case "P2002":
                status = HttpStatus.CONFLICT;
                message = "Resource already exists";
                break;

            case "P2025":
                status = HttpStatus.NOT_FOUND;
                message = "Resource not found";
                break;

            case "P2003":
                status = HttpStatus.CONFLICT;
                message = "Operation violates a relationship constraint";
                break;

            case "P2024":
                status = HttpStatus.SERVICE_UNAVAILABLE;
                message = "Database temporarily unavailable";
                break;

            case "P2034":
                status = HttpStatus.CONFLICT;
                message = "Concurrent operation conflict";
                break;

            default:
                status = HttpStatus.INTERNAL_SERVER_ERROR;
                message = "Database operation failed";

                this.logger.error(
                    `Unhandled Prisma error: ${exception.code}`
                );
        }

        response.status(status).json({
            statusCode: status,
            message,
            timestamp: new Date().toISOString(),
            path: request.path
        });
    }
}
