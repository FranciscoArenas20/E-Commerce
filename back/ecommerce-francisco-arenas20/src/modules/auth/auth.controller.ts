import { Body, Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { CreateUserDTO, LoginDTO } from "../users/DTO/user.dto";


@Controller('auth')
export class AuthController{
    constructor(private readonly authService: AuthService){}

    @Get()
    getAuth(){
        return this.authService.getAuths()
    }

    @Post('signup')
    SignUp(@Body() user: CreateUserDTO){
        return this.authService.signUp(user)
    }

    @Post('login')
    loginUser(@Body() login: LoginDTO){
        const {email, password} = login
        return this.authService.loginUser(email, password)
        
    }
}