import { BadRequestException, Injectable } from "@nestjs/common";
import { ILogin } from "src/interfaces/interfaces";
import { UsersRepository } from "../users/users.repository";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "src/entities/users.entity";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService{

    constructor(private repository : UsersRepository,
        private readonly jwtService: JwtService
    ){}
    getAuths(){
        return `Get Auth`
    }


    async signUp(user: Partial<User>){

        const {email, password} = user

        if(!email || !password)
            return "Debe incluir email y password"
        const findUser = await this.repository.getUserByEmail(email)
        if(findUser){
            throw new BadRequestException
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        return await this.repository.createUser({...user, password: hashedPassword})

        

    }

    async loginUser(email: string, password: string){

        //1-comprobar que se introduce email y password
        if(!email || !password) return 'Debe Introducirse Email y Password'

        //2-comprobar que el usuario existe
        const foundUser = await this.repository.getUserByEmail(email)
        if(!foundUser) throw new BadRequestException("Credenciales Incorrectas")

        //3-comprobar que el password es correcto
        const comparePassword = await bcrypt.compare(password, foundUser.password)
        if(!comparePassword) throw new BadRequestException("Credenciales Incorrectas")

        //4-crear y asignar el 
        const payload = {email: foundUser.email, name: foundUser.name, isAdmin: foundUser.isAdmin}
        const token = this.jwtService.sign(payload)

        return {
            message: "Usuario Loggueado",
            token: token
        }


}

}