import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { UserDTO } from "../dto/UserDTO";
import { UpdateUserDTO } from "../dto/UpdateUserDTO";
import { Userservice } from "../service/UserService";

@Controller("api/v1/users")
export class UserController{

    constructor(private readonly userService: Userservice){}

    @Get(':id')
    getUser(@Param('id') id: number) {
        return this.userService.listOne(id);
    }

    @Get()
    getAllUsers(){
        return this.userService.listAll(); 
    }

    @Post()
    create(@Body() dto: UserDTO){
        return this.userService.createOne(dto);
    }

    @Delete(':id')
    delete(@Param('id') id:number){
        return this.userService.deleteOne(id);
    }

    @Patch(':id')
    update(@Param('id') id:number, @Body() dto: UpdateUserDTO){
        return { message: "Rota PATCH USER funcionando", id, date: dto } 
    }
}