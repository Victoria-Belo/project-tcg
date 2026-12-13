import { Repository } from "typeorm";
import { Card } from "../entitie/Card";
import { IBase } from "../interface/IBase";
import { InjectRepository } from "@nestjs/typeorm";
import { CardDTO } from "../dto/CardDTO";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CardTCGStatus } from "../enums/CardTCGStatus";
import { User } from "../entitie/User";
import { UpdateCardDTO } from "../dto/UpdateCardDTO";

@Injectable()
export class CardService implements IBase<Card>{

    constructor(@InjectRepository(Card) private readonly cardRepository : Repository<Card>, @InjectRepository(User) private readonly userRepository : Repository<User> ){}
    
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
    
    async deleteOne(idUser:number, id:number): Promise<boolean> {
        //deletar uma carta exige: 1) saber se user existe. 2) saber se carta existe.2+queries = findOne
        const card = await this.cardRepository.findOne({
            where: { 
            id, 
            user: { id: idUser } 
            },
        });
        if (!card) {
            throw new NotFoundException(`Carta com ID ${id} não encontrada para este usuário`);
        }
        await this.cardRepository.remove(card);
        return true;
    } 

    async update(idUser: number, idCard: number, dto: UpdateCardDTO): Promise<Card> {
        // 1. Busca a carta garantindo que ela existe E pertence ao usuário em uma única consulta
        const card = await this.cardRepository.findOne({
            where: { 
            id: idCard, 
            user: { id: idUser } 
            },
        });
        if (!card) {
            throw new NotFoundException(`Carta com ID ${idCard} não encontrada para este usuário`);
        }
        Object.assign(card, dto);
        return await this.cardRepository.save(card);
    }

}