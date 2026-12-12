import { Repository } from "typeorm";
import { Card } from "../entitie/Card";
import { IBase } from "../interface/IBase";
import { InjectRepository } from "@nestjs/typeorm";
import { CardDTO } from "../dto/CardDTO";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CardTCGStatus } from "../enums/CardTCGStatus";

@Injectable()
export class CardService implements IBase<Card>{

    constructor(@InjectRepository(Card) private readonly cardRepository : Repository<Card>){}
    
    async listOne(id:number): Promise<Card> { 
        const card = await this.cardRepository.findOneBy({id});
        if(!card){
          throw new NotFoundException(`Carta com ID ${id} não encontrada`);
        }
        return card; 
    }
    async listAll(): Promise<Card[]> {
        return await this.cardRepository.find();
    }
    listPerFilter(...args: any[]): Card[] | Promise<Card[]> {
        throw new Error("Method not implemented.");
    }
    async createOne(dto: CardDTO): Promise<Card> {
        const cleanedId = dto.idTCG?.trim() || null;
        const newCard = this.cardRepository.create({
            ...dto,
            idTCG: cleanedId ? cleanedId.toUpperCase() : null,
            idTCGstatus: cleanedId ? CardTCGStatus.MANUAL : CardTCGStatus.PENDING,
            user: { id: dto.userId }
        });
        return await this.cardRepository.save(newCard);
    }
    deleteOne(id:number): Promise<boolean> {
        throw new Error("Method not implemented.");
    } 
}