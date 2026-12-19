import { ILike, Repository } from "typeorm";
import { Card } from "../entitie/Card";
import { IBase } from "../interface/IBase";
import { InjectRepository } from "@nestjs/typeorm";
import { CardDTO } from "../dto/CardDTO";
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CardTCGStatus } from "../enums/CardTCGStatus";
import { User } from "../entitie/User";
import { UpdateCardDTO } from "../dto/UpdateCardDTO";
import * as XLSX from 'xlsx';
import { ImportCardDTO } from "../dto/ImportCardDTO";
import { CardStatus } from "../enums/CardStatus";
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
export class CardService implements IBase<Card>{
    
    constructor(@InjectRepository(Card) private readonly cardRepository : Repository<Card>, @InjectRepository(User) private readonly userRepository : Repository<User> ){}
    
    async listAll(filters: {
        cardName?: string;
        userId?: number;
        page?: number;
        limit?: number;
    }): Promise<Card[] | { data: Card[]; meta: { totalItems: number; currentPage: number; itemsPerPage: number; totalPages: number; }; }> {
     
        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const skip = (page - 1) * limit;
        const where: any = {};

        if (filters.cardName) {
            where.cardName = ILike(`%${filters.cardName}%`);
        }

        if (filters.userId) {
            where.user = { id: filters.userId };
        }                
        // findAndCount retorna um array com [listaDeItens, totalNoBanco]
        const [data, total] = await this.cardRepository.findAndCount({
            where,
            take: limit,
            skip: skip,
            order: { id: 'DESC' }, // Mais recentes primeiro
        });

        return {
            data,
            meta: {
            totalItems: total,
            currentPage: page,
            itemsPerPage: limit,
            totalPages: Math.ceil(total / limit),
            },
        };  
    }
    
    async listOne(id:number): Promise<Card> { 
        const card = await this.cardRepository.findOneBy({id});
        if(!card){
          throw new NotFoundException(`Carta com ID ${id} não encontrada`);
        }
        return card; 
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

    async importFromExcel(buffer: Buffer<ArrayBufferLike>, id: number) {
        //verificar se userId existe
        const user = await this.userRepository.findOneBy({id});
        if(!user){
            throw new NotFoundException(`Usuário não encontrado`);
        }
        //encontrou, vamos validar o excel dele
         // 2. Lê o arquivo Excel da memória
        const workbook = XLSX.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0]; // Pega a primeira aba
        const rawRows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
        if (rawRows.length === 0) {
            throw new BadRequestException('A planilha está vazia.');
        }
        const validCards: Card[] = [];
        const errors: { linha: number; erros: string[] }[] = [];

        // O loop começa aqui, pegando linha por linha de 'rawRows'
        for (let i = 0; i < rawRows.length; i++) {
            const row: any = rawRows[i];
            const lineNumber = i + 2;

            const dto = plainToInstance(ImportCardDTO, {
                idTCG: row['ID TCG'] ? String(row['ID TCG']) : undefined,
                cardName: row['Nome da Carta'],
                cardLink: row['Link'],
                country: row['País'],
                status: row['Status'] || CardStatus.AVAILABLE,
                rarity: row['Raridade'],
                condition: row['Condição'],
                unityPrice: row['Preço'],
                artist: row['Artista'],
                source: row['Coleção'],
                obs: row['Observação'],
            });
            const validationErrors = await validate(dto);
            if (validationErrors.length > 0) {
                const messages = validationErrors.flatMap((err) => Object.values(err.constraints || {}));
                errors.push({ linha: lineNumber, erros: messages });
            } else {               
                const card = new Card();
                console.log(dto.idTCG !== null)
                 if(dto.idTCG !== null){
                    card.idTCGstatus = CardTCGStatus.MANUAL;
                }
                Object.assign(card, dto);
                card.user = user;
                validCards.push(card);
            }
        } // <-- O loop termina aqui, depois de checar todas as linhas!
        if(errors.length > 0){
            throw new BadRequestException({
                message: 'Erro ao tentar importar planilha',
                errors: errors,
            });
        }
        return await this.cardRepository.save(validCards, { chunk: 500 });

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