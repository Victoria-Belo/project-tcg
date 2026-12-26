import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { UserDTO } from "../dto/UserDTO";
import { UpdateUserDTO } from "../dto/UpdateUserDTO";
import { Userservice } from "../service/UserService";
import { AuthGuard } from "../auth/AuthGuard";
import { Roles } from "../auth/decorator/roles";
import { RolesGuard } from "../auth/RolesGuard";

@UseGuards(AuthGuard)
@Controller("api/v1/users")
export class UserController{

    constructor(private readonly userService: Userservice){}

    //@UseGuards(AuthGuard, RolesGuard)
    //@Roles('ADMIN')
    @Get(':id')
    getUser(@Param('id') id: number) {
        return this.userService.listOne(id);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Get()
    getAllUsers(@Query('name') username?: string, 
        @Query('cpf') cpf?: string,
        @Query('page') page?: string, 
        @Query('limit') limit?: string){
        return this.userService.listAll({
        username, 
        cpf,
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined}); 
    }

    @Post()
    create(@Body() dto: UserDTO){
        return this.userService.createOne(dto);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Delete(':id')
    delete(@Param('id') id:number){
        return this.userService.deleteOne(id);
    }

    @Patch(':id')
    update(@Param('id') id:number, @Body() dto: UpdateUserDTO){
        return this.userService.update(id, dto); 
    }
}