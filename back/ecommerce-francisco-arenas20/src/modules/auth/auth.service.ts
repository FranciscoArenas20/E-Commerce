import { Injectable } from "@nestjs/common";
import { ILogin } from "src/interfaces/interfaces";
import { UsersRepository } from "../users/users.repository";

@Injectable()
export class AuthService{

    constructor(private repository : UsersRepository){}
    getAuths(){
        return `Get Auth`
    }

    async loginUser(email: string, password: string){

    if(!email || !password) return 'Debe Introducirse Email y Password'

    const userFind = await this.repository.getUserByEmail(email)
    if(!userFind || userFind.password !== password) {
        return 'Credenciales Incorrectas'
    } else return "Inicio de sesion valido (Token)"
}

}