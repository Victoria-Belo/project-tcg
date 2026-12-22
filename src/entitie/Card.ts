import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CardStatus } from "../enums/CardStatus";
import { CardCondition } from "../enums/CardCondition";
import { CardRarity } from "../enums/CardRarity";
import { User } from "./User";
import { CardTCGStatus } from "../enums/CardTCGStatus";

@Entity('card')
export class Card {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.cards, { onDelete: 'CASCADE' })
  user: User;

  @Column({type: 'varchar', nullable : true})
  idTCG?: string | null;

  @Column({default: CardTCGStatus.PENDING})
  idTCGstatus: CardTCGStatus;

  @Column()
  cardName: string;

  @Column({ type: 'varchar', nullable: true })
  cardLink: string | null;

  @Column()
  country: string;

  @Column({type: 'text', default: CardStatus.AVAILABLE })
  status: CardStatus;       //DISPONÍVEL | VENDIDO | À VENDA

  @Column({type:'text'})
  rarity: CardRarity;      // 'COMUM' | 'RARA' | 'ULTRA RARA'...

  @Column({type:'text'})
  condition: CardCondition;   // 'NM' | 'SP' | 'MP' | 'DMG'

  @Column({type:'decimal', precision:10, scale:2})
  unityPrice: number;

  @Column({type: 'varchar', nullable:true})
  artist?: string | null;

  @Column({type: 'varchar', nullable:true})
  source?:string | null;
  
  @Column({type:'decimal', precision:10, scale:2})
  costPrice: number;

  @Column({type:'varchar', nullable:true})
  obs?: string | null;
}
