import { IsEmail, IsString, IsStrongPassword } from "class-validator";

export class CreateUserDto {
    
    @IsString()
    nome: string;

    @IsEmail()
    email: string;

    @IsStrongPassword({
        minLength: 8,
        minUppercase: 1,
    })
    password: string;
    
}