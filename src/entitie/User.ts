import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Card } from "./Card";

@Entity('user')
export class User{

    @PrimaryGeneratedColumn()
    id:number;

    @OneToMany(() => Card, (card) => card.user)
    cards: Card[];

    @Column()
    cpf:string;
    
    @Column()
    name:string;
    
    @Column()
    email:string;
    
    @Column({ type: 'datetime', nullable: true })
    lastLogin:Date;
    
    @CreateDateColumn()
    createdate:Date;   

    @UpdateDateColumn() 
    updatedAt: Date;
    
}