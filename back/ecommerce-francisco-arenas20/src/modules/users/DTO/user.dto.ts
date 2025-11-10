import { PickType } from "@nestjs/mapped-types"
import { IsBoolean, IsEmail, IsEmpty, IsNotEmpty, IsNumber, IsOptional, IsString, IsStrongPassword, length, Length, Validate } from "class-validator"
import { MatchPassword } from "src/decorator/matchPassword.decorator"



export class CreateUserDTO {

    @IsNotEmpty()
    @IsString()
    @Length(3, 8)
    name: string

    /**
     * Debe ser un correo
     * @example 'testo01@algo.com'
     */
    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    @Length(8, 15)
    @IsStrongPassword({
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    },
{ message: "Password debe tener una minuscula, una mayuscula, un numero y un simbolo: !@#$%^&* "})
    password: string

    @IsNotEmpty()
    @Validate(MatchPassword, ['password'])
    confirmPassword: string
    
    @IsNotEmpty()
    @IsString()
    @Length(3, 80)
    address: string

    @IsNotEmpty()
    @IsNumber()
    phone: number

    @IsNotEmpty()
    @IsString()
    @Length(5, 20)
    country: string

    @IsNotEmpty()
    @IsString()
    @Length(5, 20)
    city: string

}

export class UpdateUserDTO {

    @IsEmpty()
    name: string

    @IsEmpty()
    email: string

    @IsOptional()
    @IsString()
    @Length(8, 15)
    @IsStrongPassword({
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    },
{ message: "Password debe tener una minuscula, una mayuscula, un numero y un simbolo: !@#$%^&* "})
    password: string
    
    @IsOptional()
    @IsString()
    @Length(3, 80)
    address: string

    @IsOptional()
    @IsNumber()
    phone: number

    @IsOptional()
    @IsString()
    @Length(5, 20)
    country: string

    @IsOptional()
    @IsString()
    @Length(5, 20)
    city: string

    

}

export class LoginDTO extends PickType(CreateUserDTO, [
    /**
     * Debe ser un correo
     * @example 'testo01@algo.com'
     */
    'email',
    /**
     * Debe ser un password
     * @example 12!@AH
     */
     'password']){}