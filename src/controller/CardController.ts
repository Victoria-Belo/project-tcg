import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CardDTO } from "../dto/CardDTO";
import { UpdateCardDTO } from "../dto/UpdateCardDTO";
import { CardService } from "../service/CardService";

@Controller("api/v1/cards")
export class CardController{

    constructor(private readonly cardService: CardService){}

    @Get(':id')
    getCard(@Param('id') id: number) {
      return this.cardService.listOne(id);
    }

    @Get()
    getAllcards(){
        return this.cardService.listAll();
    }

    @Post()
    create(@Body() dto: CardDTO){
        console.log(dto);
        return this.cardService.createOne(dto);
    }

    @Delete(':id')
    delete(@Param('id') id:number){
        return this.cardService.deleteOne(id);
    }

    @Patch(':id')
    update(@Param('id') id:number, @Body() dto: UpdateCardDTO){
        return { message: "Rota PATCH CARD funcionando", id, date: dto } 
    }
    
}