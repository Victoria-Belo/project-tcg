import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CardDTO } from "../dto/CardDTO";
import { UpdateCardDTO } from "../dto/UpdateCardDTO";

@Controller("api/v1/cards")
export class CardController{
    @Get(':id')
    getCard(@Param('id') id: string) {
        return { message: `Buscando carta ID ${id}` };
    }

    @Get()
    getAllcards(){
        return { message: "Rota GET ALL funcionando" } 
    }

    @Post()
    create(@Body() dto: CardDTO){
        console.log(dto);
        return { message: "Rota POST funcionando", date: dto } 
    }

    @Delete(':id')
    delete(@Param('id') id:string){
        return { message: "Rota DEL funcionando", id } 
    }

    @Patch(':id')
    update(@Param('id') id:string, @Body() dto: UpdateCardDTO){
        return { message: "Rota PATCH CARD funcionando", id, date: dto } 
    }
    
}