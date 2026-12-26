import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginDTO{
    @IsEmail({}, {message: 'E-mail inválido'})
    email:string;

    @IsString()
    @IsNotEmpty({message: "Informe a senha"})
    password:string
} 