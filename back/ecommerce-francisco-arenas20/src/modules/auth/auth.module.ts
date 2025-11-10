import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { UsersModule } from "../users/users.module";
import { UsersRepository } from "../users/users.repository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../users/Repository/users.entity";


@Module({
    imports:[TypeOrmModule.forFeature([User])],
    providers:[AuthService, UsersRepository],
    controllers:[AuthController]
})
export class AuthModule{}