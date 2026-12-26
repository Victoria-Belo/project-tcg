import { ILike, Repository } from "typeorm";
import { UserDTO } from "../dto/UserDTO";
import { User } from "../entitie/User";
import { IBase } from "../interface/IBase";
import { InjectRepository } from "@nestjs/typeorm";
import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { UpdateUserDTO } from "../dto/UpdateUserDTO";
import * as bcrypt from 'bcrypt';

@Injectable()
export class Userservice implements IBase<User>{

    private readonly SALT_ROUNDS = 10;

    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>){}
    
    async listOne(id:number): Promise<User> {
        const user = await this.userRepository.findOneBy({id});
        if(!user) {
            throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
        }
        return user;       
    }    

    async listAll(filters: {
        username?: string;
        cpf?: string;
        page?: number;
        limit?: number;
    }): Promise<User[] | { data: User[]; meta: { totalItems: number; currentPage: number; itemsPerPage: number; totalPages: number; }; }> 
    {
        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const skip = (page - 1) * limit;
        const where: any = {};

        if (filters.username) {
            where.name = ILike(`%${filters.username}%`);
        }

        if (filters.cpf) {
            where.cpf = ILike(`%${filters.cpf}%`);
        }                
        // findAndCount retorna um array com [listaDeItens, totalNoBanco]
        const [data, total] = await this.userRepository.findAndCount({
            where,
            take: limit,
            skip: skip,
            order: { id: 'DESC' }, // Mais recentes primeiro
        });

        return {
            data,
            meta: {
            totalItems: total,
            currentPage: page,
            itemsPerPage: limit,
            totalPages: Math.ceil(total / limit),
            },
        };          
    }
  
    async createOne(dto:UserDTO): Promise<User> {
        await this.ensureUserDoesNotExist(dto.email);
        const hashedPassword = await this.hashPassword(dto.password);        
        const user = this.userRepository.create({...dto, password: hashedPassword }); 
        return await this.userRepository.save(user);
    }

    async deleteOne(id:number): Promise<boolean>{
        const user = await this.userRepository.findOneBy({id});
        if(!user){ 
            return false;
        }
        await this.userRepository.delete(id);
        return true;
    }

    async update(id: number, dto: UpdateUserDTO): Promise<User> {
        const user = await this.userRepository.preload({
            id,
            ...dto,
        });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }
        return await this.userRepository.save(user);
    }

    private async ensureUserDoesNotExist(email: string): Promise<void> {
        const userExists = await this.userRepository.findOne({
        where: [{ email }],});
        if (userExists) {
            throw new ConflictException('E-mail já cadastrado no sistema.');
        }
    }

    async findByEmail(email:string): Promise<User>{
        const user = await this.userRepository.findOneBy({email});
        if(!user){
            throw new NotFoundException('Usuário não encontrado');
        }
        return user;
    }
    
    private async hashPassword(plainPassword: string): Promise<string> {
        return bcrypt.hash(plainPassword, this.SALT_ROUNDS);
    }
   
    async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(plainPassword, hashedPassword);
    }

    

}