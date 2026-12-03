import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";




export class UnifiedResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>) {
        const response = context.switchToHttp().getResponse()

        
        return next.handle().pipe(
            map(data =>({
                data,
                message:"Success",
                status:response.statusCode
            }))
        )
    }
}