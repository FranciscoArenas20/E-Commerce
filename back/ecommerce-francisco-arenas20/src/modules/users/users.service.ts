import { Injectable } from "@nestjs/common";
import { UsersRepository } from "./users.repository";
import { IUser } from "src/interfaces/interfaces";

@Injectable()
export class UsersService{
    constructor(private usersRepository: UsersRepository){}

    getUsers(page: number, limit: number){
        return this.usersRepository.getUsers(page, limit)
    }

    getUserById(id: string){
        return this.usersRepository.getUserById(id)
    }

    createNewUser(newUser: any){
        return this.usersRepository.createUser(newUser)
    }

    updateUser(userNewData: any, id: string){
        return this.usersRepository.updateUser(userNewData, id)
    }

    // deleteUser(id: string){
    //     return this.usersRepository.deleteUser(id)
    // }

}