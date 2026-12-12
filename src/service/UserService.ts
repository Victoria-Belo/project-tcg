import { Repository } from "typeorm";
import { UserDTO } from "../dto/UserDTO";
import { User } from "../entitie/User";
import { IBase } from "../interface/IBase";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class Userservice implements IBase<User>{
    
    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>){}
    
    async listOne(id:number): Promise<User> {
        const user = await this.userRepository.findOneBy({id});
        if(!user) {
            throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
        }
        return user;       
    }
    async listAll(): Promise<User[]> {
        return this.userRepository.find();
    }
    listPerFilter(...args: any[]): Promise<User[]> {
        throw new Error("Method not implemented.");
    }
    async createOne(dto:UserDTO): Promise<User> {
        const user = this.userRepository.create({...dto}); 
        return this.userRepository.save(user);
    }

    async deleteOne(id:number): Promise<boolean>{
        const user = this.userRepository.findOneBy({id});
        if(!user){
            return false;
        }
        this.userRepository.delete(id);
        return true;
    }
}