export class Card {
  id: number;
  idTCG: string;
  cardName: string;
  cardLink: string;
  country: string;
  inventory: number;
  status: string;
  rarity: string;
  unityPrice: number;
  artist?: string;
  source?:string;
  obs?: string;
}
