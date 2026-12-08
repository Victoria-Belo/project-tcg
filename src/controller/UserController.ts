import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { UserDTO } from "../dto/UserDTO";
import { UpdateUserDTO } from "../dto/UpdateUserDTO";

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

    @Patch(':id')
    update(@Param('id') id:string, @Body() dto: UpdateUserDTO){
        console.log(dto);
        return { message: "Rota PATCH USER funcionando", id, date: dto } 
        }
}