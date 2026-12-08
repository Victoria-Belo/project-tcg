export class Card {
  id: number;
  idTCG?: string;
  idTCGstatus: string;
  cardName: string;
  cardLink: string;
  country: string;
  status: string;       //DISPONÍVEL | VENDIDO | À VENDA
  rarity: string;      // 'COMUM' | 'RARA' | 'ULTRA RARA'...
  condition: string;   // 'NM' | 'SP' | 'MP' | 'DMG'
  unityPrice: number;
  artist?: string;
  source?:string;
  obs?: string;
}
