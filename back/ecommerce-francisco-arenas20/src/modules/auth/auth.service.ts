import { Injectable } from "@nestjs/common";
import { ILogin } from "src/interfaces/interfaces";
import { UsersRepository } from "../users/users.repository";

@Injectable()
export class AuthService{

    constructor(private repository : UsersRepository){}
    getAuths(){
        return `Get Auth`
    }

    loginUser(email, password){

    if(!email || !password) return 'Debe Introducirse Email y Password'

    const userFind = this.repository.getUserByEmail(email)
    if(!userFind || userFind.password !== password) {
        return 'Credenciales Incorrectas'
    } else return "Inicio de sesion valido (Token)"
}

}