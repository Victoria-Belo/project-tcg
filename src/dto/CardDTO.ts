import { IsEnum, IsNumber, IsOptional, IsString} from "class-validator";
import { CardStatus } from "../enums/CardStatus";
import { CardCondition } from "../enums/CardCondition";
import { CardRarity } from "../enums/CardRarity";

export class CardDTO{
  @IsOptional()
  @IsString()
  idTCG: string | null;

  @IsNumber()
  userId: number;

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

  @IsNumber()
  unityPrice: number;

  @IsOptional()
  @IsString()
  artist?: string | null;

  @IsOptional()
  @IsString()
  source?:string | null;

  @IsNumber()
  costPrice: number;

  @IsOptional()
  @IsString()
  obs?: string | null;

}