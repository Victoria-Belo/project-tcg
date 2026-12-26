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
    
    @Column({ unique: true})
    email:string;

    @Column()
    password:string;

    @Column({ default: 'USER' })
    role:string;
    
    @Column({ type: 'datetime', nullable: true })
    lastLogin:Date;
    
    @CreateDateColumn()
    createdate:Date;   

    @UpdateDateColumn() 
    updatedAt: Date;
    
    
}