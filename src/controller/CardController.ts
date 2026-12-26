import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post, Query, UploadedFile, UseGuards, UseInterceptors, Request } from "@nestjs/common";
import { CardDTO } from "../dto/CardDTO";
import { UpdateCardDTO } from "../dto/UpdateCardDTO";
import { CardService } from "../service/CardService";
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { DashboardFilterDTO } from "../dto/DashboardFilterDTO";
import { AuthGuard } from "../auth/AuthGuard";
import { Roles } from "../auth/decorator/roles";
import { RolesGuard } from "../auth/RolesGuard";

@UseGuards(AuthGuard)
@Controller("api/v1/cards")
export class CardController{

    constructor(private readonly cardService: CardService){}

    @Get('dashboard')
    getDashboard(
    @Query() filters: DashboardFilterDTO, @Request() req: { user: {sub: number; email: string; role: string}}){
        const userId = req.user.sub; 
        return this.cardService.getDashboard(userId, filters)
    }
    
    @Get(':id')
    getCard(@Param('id') id: number) {
      return this.cardService.listOne(id);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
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

    @Post('import')
    @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 5 * 1024 * 1024 }, // Limite de 5MB
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(xlsx|xls)$/)) {
          return cb(new BadRequestException('Apenas arquivos Excel (.xlsx, .xls) são permitidos!'), false);
        }
        cb(null, true);
      },
    }),)
    importData(@UploadedFile() file: Express.Multer.File, @Request() req: { user: {sub: number; email: string; role: string}}){
        if (!file) {
            throw new BadRequestException('Nenhum arquivo foi enviado.');
        }        
        const userId = req.user.sub; 
        console.log("o que tem dentro do req.user.sub? ->", userId);
        return this.cardService.importFromExcel(file.buffer, userId);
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