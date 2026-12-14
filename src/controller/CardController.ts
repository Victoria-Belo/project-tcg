import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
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
    getAllcards(
    @Query('cardName') cardName?: string, 
    @Query('page') page?: string, 
    @Query('limit') limit?: string){
        return this.cardService.listAll({
        cardName,
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined});
    }

    @Post()
    create(@Body() dto: CardDTO){
        console.log(dto);
        return this.cardService.createOne(dto);
    }

    @Delete('user/:id/:idCard')
    delete(@Param('id') idUser:number, @Param('idCard') idCard:number){
        return this.cardService.deleteOne(idUser, idCard);
    }

    @Patch('user/:id/:idCard')
    update(@Param('id') idUser:number, @Param('idCard')idCard: number, @Body() dto: UpdateCardDTO){
        return this.cardService.update(idUser, idCard, dto);
    }
    
}