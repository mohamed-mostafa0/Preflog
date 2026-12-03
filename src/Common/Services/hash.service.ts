import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt" 




@Injectable()
export class HashingService {
    async hash(data:string):Promise<string>{
        return bcrypt.hash(data , 12)
    }

    async compare(data:string , encrypted:string):Promise<Boolean>{
        return bcrypt.compare(data , encrypted)
    }
}