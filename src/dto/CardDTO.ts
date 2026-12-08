import { IsNumber, IsOptional, IsString} from "class-validator";

export class CardDTO{
  @IsOptional()
  @IsString()
  idTCG: string | null;

  @IsString()
  cardName: string;

  @IsString()
  cardLink: string;

  @IsString()
  country: string;

  @IsString()
  status: string;  // 'DISPONÍVEL' | 'VENDIDO' | 'À VENDA'

  @IsString()
  rarity: string; // 'COMUM' | 'RARA' | 'ULTRA RARA'...

  @IsString()
  condition: string;   // 'NM' | 'SP' | 'MP' | 'DMG'

  @IsNumber()
  unityPrice: number;

  @IsOptional()
  @IsString()
  artist?: string | null;

  @IsOptional()
  @IsString()
  source?:string | null;

  @IsOptional()
  @IsString()
  obs?: string | null;

}