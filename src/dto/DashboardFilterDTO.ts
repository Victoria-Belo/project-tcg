import { IsEnum, IsOptional, IsString } from 'class-validator';
import { CardStatus } from '../enums/CardStatus';
import { CardRarity } from '../enums/CardRarity';
import { CardCondition } from '../enums/CardCondition';

export class DashboardFilterDTO {
  @IsOptional()
  @IsEnum(CardStatus)
  status?: CardStatus;

  @IsOptional()
  @IsEnum(CardRarity)
  rarity?: CardRarity;

  @IsOptional()
  @IsEnum(CardCondition)
  condition?: CardCondition;

  @IsOptional()
  @IsString()
  source?: string; // Ex: filtrar por coleção ("Obsidian Flames")

  @IsOptional()
  @IsString()
  country?: string; // Ex: filtrar por país ("Brasil")
}
