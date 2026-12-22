import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { CardStatus } from "../enums/CardStatus";
import { CardRarity } from "../enums/CardRarity";
import { CardCondition } from "../enums/CardCondition";
import { Type } from "class-transformer";

export class ImportCardDTO{
    @IsOptional()
    @IsString()
    idTCG: string | null;

    @IsNotEmpty()
    @IsString()
    cardName: string;

    @IsOptional()
    @IsString()
    cardLink: string | null;

    @IsString()
    country: string;

    @IsEnum(CardStatus)
    status: CardStatus;  // 'DISPONÍVEL' | 'VENDIDO' | 'À VENDA'

    @IsEnum(CardRarity)
    rarity: CardRarity; // 'COMUM' | 'RARA' | 'ULTRA RARA'...

    @IsEnum(CardCondition)
    condition: CardCondition;   // 'NM' | 'SP' | 'MP' | 'DMG'

    @Type(() => Number)
    @IsNumber()
    unityPrice: number;

    @IsOptional()
    @IsString()
    artist?: string | null;

    @IsOptional()
    @IsString()
    source?:string | null;

    @Type(() => Number)
    @IsNumber()
    costPrice: number;

    @IsOptional()
    @IsString()
    obs?: string | null;

}