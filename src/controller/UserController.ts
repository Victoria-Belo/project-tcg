import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { UserDTO } from "../dto/UserDTO";

@Controller("api/v1/users")
export class UserController{
    @Get(':id')
        getUser(@Param('id') id: string) {
            return { message: `Buscando usuário ID ${id}` };
        }
    
        @Get()
        getAllUsers(){
            return { message: "Rota GET ALL USERS funcionando" } 
        }
    
        @Post()
        create(@Body() dto: UserDTO){
            console.log(dto);
            return { message: "Rota POST funcionando", date: dto } 
        }
    
        @Delete(':id')
        delete(@Param('id') id:string){
            return { message: "Rota DEL USER funcionando", id } 
        }
}