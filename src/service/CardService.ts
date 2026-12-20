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
import { DashboardFilterDTO } from "../dto/DashboardFilterDTO";
import { CardCondition } from "../enums/CardCondition";
import { CardRarity } from "../enums/CardRarity";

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
        const user = await this.userRepository.findOneBy({id});
        if(!user){
            throw new NotFoundException(`Usuário não encontrado`);
        }
        const workbook = XLSX.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0]; // Pega a primeira aba
        const rawRows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
        if (rawRows.length === 0) {
            throw new BadRequestException('A planilha está vazia.');
        }
        const validCards: Card[] = [];
        const errors: { linha: number; erros: string[] }[] = [];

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
                costPrice: row['Preço de Custo'],
                obs: row['Observação'],
            });
            const validationErrors = await validate(dto);
            if (validationErrors.length > 0) {
                const messages = validationErrors.flatMap((err) => Object.values(err.constraints || {}));
                errors.push({ linha: lineNumber, erros: messages });
            } else {               
                const card = new Card();
                 if(dto.idTCG){
                    card.idTCGstatus = CardTCGStatus.MANUAL;
                }
                Object.assign(card, dto);
                card.user = user;
                validCards.push(card);
            }
        } 
        if(errors.length > 0){
            throw new BadRequestException({
                message: 'Erro ao tentar importar planilha',
                errors: errors,
            });
        }
        return await this.cardRepository.save(validCards, { chunk: 500 });
    }
    
    async deleteOne(idUser:number, id:number): Promise<boolean> {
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

    async getDashboard(userId: number, filters: DashboardFilterDTO) {
        // 1. Verifica se o usuário existe
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }
        // 2. Monta o filtro dinâmico (já prendendo ao dono das cartas!)
        const where: any = {
            user: { id: userId },
        };

        if (filters.status) {
            where.status = filters.status;
        }
        if (filters.rarity) {
            where.rarity = filters.rarity;
        }
        if (filters.condition) {
            where.condition = filters.condition;
        }
        if (filters.source) {
            where.source = ILike(`%${filters.source}%`);
        }
        if (filters.country) {
            where.country = ILike(`%${filters.country}%`);
        }

        // 3. Busca TODAS as cartas que batem com o filtro (sem paginação)
        const cards = await this.cardRepository.find({ where });

        // 4. 
        let totalInvested = 0;    // Quanto custou tudo (costPrice)
        let grossRevenue = 0;     // Faturamento bruto (unityPrice das VENDIDAS)
        let netProfit = 0;        // Lucro líquido real (unityPrice - costPrice das VENDIDAS)
        let stockValue = 0;       // Valor em estoque (unityPrice das que NÃO foram vendidas)
        let potentialProfit = 0;  // Lucro estimado se vender todo o estoque

        let countAvailable = 0;
        let countForSale = 0;
        let countSold = 0;
       
        //para gráficos
        const byRarity: Record<string, { count: number; totalValue: number }> = {};

        // 5. Percorre cada carta somando os valores nas caixinhas certas
        for (const card of cards) {
            // Convertendo para Number para garantir que o SQLite não traga como texto
            const price = Number(card.unityPrice) || 0;
            const cost = Number(card.costPrice) || 0;

            // Soma o custo de toda carta que entrou na coleção
            totalInvested += cost;

            // Pega a raridade da carta atual (ex: 'RARA')
            const rarityKey = card.rarity;

            // Se ainda não existe essa raridade no objeto, cria ela zerada
            if (!byRarity[rarityKey]) {
                byRarity[rarityKey] = { count: 0, totalValue: 0 };
            }

            // Soma +1 na quantidade e o preço da carta no valor total daquela raridade
            byRarity[rarityKey].count += 1;
            byRarity[rarityKey].totalValue = Number((byRarity[rarityKey].totalValue + price).toFixed(2));


            // Verifica o status da carta para separar o que já virou dinheiro do que ainda é estoque
            // (Ajuste os nomes dos Enums abaixo caso no seu código estejam diferentes, ex: CardStatus.VENDIDO)
            if (card.status === CardStatus.SOLD) {
                grossRevenue += price;
                netProfit += (price - cost);
                countSold++;
            } else {
                // Se não foi vendida, está no estoque (DISPONÍVEL ou À VENDA)
                stockValue += price;
                potentialProfit += (price - cost);
                if (card.status === CardStatus.AVAILABLE) {
                    countAvailable++;
                } else {
                    countForSale++;
                }
            }
        }
        // 6. Calcula a margem de lucro (%) sobre o que foi vendido
        const profitMargin = grossRevenue > 0 
            ? Number(((netProfit / grossRevenue) * 100).toFixed(2)) 
            : 0;

        // 7. Devolve o resumo contábil limpo e arredondado para 2 casas decimais
        return {
                totalCards: cards.length,
                quantities: {
                available: countAvailable,
                forSale: countForSale,
                sold: countSold,
            },
            financial: {
                totalInvested: Number(totalInvested.toFixed(2)),
                grossRevenue: Number(grossRevenue.toFixed(2)),
                netProfit: Number(netProfit.toFixed(2)),
                profitMarginPercentage: profitMargin,
                stockValue: Number(stockValue.toFixed(2)),
                potentialProfit: Number(potentialProfit.toFixed(2)),
            },
            charts: { byRarity }
        };
    }
    
}