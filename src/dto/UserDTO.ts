import { IsEmail, IsString, Length, Matches } from "class-validator";

export class UserDTO{
     @IsString()
        @Length(11, 11, { message: 'O CPF deve ter exatamente 11 números' })
        @Matches(/^\d+$/, { message: 'O CPF deve conter apenas números' })
        cpf:string;
    
        @IsString()
        name:string;
    
        @IsEmail({}, { message: 'E-mail inválido' })
        email:string;    
}