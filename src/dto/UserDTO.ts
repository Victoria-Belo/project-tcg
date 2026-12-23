import { IsEmail, IsNotEmpty, IsString, Length, Matches } from "class-validator";
import { IsCPF } from "../validator/ValidateCPF";
export class UserDTO{
     @IsString()
        @Length(11, 11, { message: 'O CPF deve ter exatamente 11 números' })
        @Matches(/^\d+$/, { message: 'O CPF deve conter apenas números' })
        @IsCPF({ message: 'O CPF informado não é válido' })
        cpf:string;
    
        @IsString()
        name:string;
    
        @IsEmail({}, { message: 'E-mail inválido' })
        email:string;    

        @Length(5, 8, { message: 'A senha deve possuir de 5 a 8 caracteres'})
        @IsString()
        @IsNotEmpty({ message: 'Senha não pode ser vazia'})
        password:string;
}