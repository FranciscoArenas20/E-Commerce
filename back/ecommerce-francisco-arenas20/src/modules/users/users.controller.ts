import { OwnerGuard } from '../auth/guards/owner.guard';
import { CreateUserDTO } from './DTO/user.dto';
import * as bcrypt from 'bcrypt';
import { Body, Controller, Get, Param, Post, Put, Delete, Query, UseGuards, ParseUUIDPipe, HttpCode } from "@nestjs/common";
import { UsersService } from "./users.service";
import { AuthController } from "../auth/auth.controller";
import { AuthGuard } from "../auth/guards/auth.guards";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "src/decorator/roles.decorator";
import { ApiBearerAuth } from "@nestjs/swagger";
import { UpdateUserDTO } from "./DTO/user.dto";

@Controller('users')
export class UsersController{
    constructor(private readonly usersService: UsersService){}

    @HttpCode(200)
    @ApiBearerAuth()
    @Get()
    @Roles('Admin')
    @UseGuards(AuthGuard, RolesGuard)
    getUsers(@Query('page') page: string, @Query('limit') limit: string) {

        if (page && limit) {
            return this.usersService.getUsers(Number(page), Number(limit))
        } else {
            return this.usersService.getUsers(1, 5) 
        }}

    @Get(':id')
    @ApiBearerAuth()
    @UseGuards(AuthGuard, OwnerGuard)
    getUserById(@Param('id', ParseUUIDPipe) id:string){
        return this.usersService.getUserById(id)
    }

    @Post()
    @Roles('Admin')
    @UseGuards(AuthGuard, RolesGuard)
    async createNewUser(@Body() newUser: CreateUserDTO){
        return this.usersService.createNewUser({...newUser, password: await bcrypt.hash(newUser.password, 10)})
    }

    @Put(':id')
    @UseGuards(AuthGuard, OwnerGuard)
    updateUser(@Body() userNewData: UpdateUserDTO, @Param('id') id:string){
        return this.usersService.updateUser(userNewData, id)
    }

    @Delete(':id')
    @UseGuards(AuthGuard, OwnerGuard)
    deleteUser(@Param('id') id:string){
        return this.usersService.deleteUser(id)
    }

}