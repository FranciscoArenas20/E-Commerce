import { Body, Controller, Get, Param, Post, Put, Delete, Query, UseGuards, ParseUUIDPipe } from "@nestjs/common";
import { UsersService } from "./users.service";
import type { IUser } from "src/interfaces/interfaces";
import { AuthController } from "../auth/auth.controller";
import { AuthGuard } from "../auth/guards/auth.guards";

@Controller('users')
export class UsersController{
    constructor(private readonly usersService: UsersService){}

    @Get()
    // @UseGuards(AuthGuard)
    getUsers(@Query('page') page: string, @Query('limit') limit: string) {

        if (page && limit) {
            return this.usersService.getUsers(Number(page), Number(limit))
        } else {
            return this.usersService.getUsers(1, 5) 
        }}

    @Get(':id')
    @UseGuards(AuthGuard)
    getUserById(@Param('id', ParseUUIDPipe) id:string){
        return this.usersService.getUserById(id)
    }

    @Post()
    createNewUser(@Body() newUser: any){
        return this.usersService.createNewUser(newUser)
    }

    @Put(':id')
    @UseGuards(AuthGuard)
    updateUser(@Body() userNewData: any, @Param(':id') id:string){
        return this.usersService.updateUser(userNewData, id)
    }

    // @Delete(':id')
    // @UseGuards(AuthGuard)
    // deleteUser(@Param('id') id:string){
    //     return this.usersService.deleteUser(id)
    // }

}